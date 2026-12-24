import json
from contextlib import contextmanager
import os
import re
import smtplib
import ssl
import time
from collections import defaultdict
from email.message import EmailMessage
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from threading import Lock

RECIPIENT = "kerylaw73@gmail.com"
ROOT = Path(os.environ.get("SITE_ROOT", "/site")).resolve()
attempts = defaultdict(list)
lock = Lock()


@contextmanager
def gmail_session(user, password):
    smtp = None
    try:
        try:
            smtp = smtplib.SMTP_SSL("smtp.gmail.com", 465, timeout=15,
                                    context=ssl.create_default_context())
            smtp.login(user, password)
        except (smtplib.SMTPServerDisconnected, OSError):
            if smtp:
                smtp.close()
            smtp = smtplib.SMTP("smtp.gmail.com", 587, timeout=15)
            smtp.ehlo()
            smtp.starttls(context=ssl.create_default_context())
            smtp.ehlo()
            smtp.login(user, password)
        yield smtp
    finally:
        if smtp:
            smtp.close()


class Handler(SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=str(ROOT), **kwargs)

    def reply(self, status, message):
        data = json.dumps({"message": message}, ensure_ascii=False).encode()
        self.send_response(status)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(data)))
        self.send_header("Cache-Control", "no-store")
        self.end_headers()
        self.wfile.write(data)

    def do_GET(self):
        if self.path == "/api/contact/status":
            ready = bool(os.environ.get("SMTP_USER") and os.environ.get("SMTP_PASSWORD"))
            self.reply(200, "ready" if ready else "unconfigured")
        elif self.path.split("?")[0].startswith(("/.", "/api/")):
            self.send_error(404)
        else:
            super().do_GET()

    def do_POST(self):
        if self.path != "/api/contact":
            return self.reply(404, "요청을 찾을 수 없습니다.")
        user, password = os.environ.get("SMTP_USER"), os.environ.get("SMTP_PASSWORD")
        if not user or not password:
            return self.reply(503, "메일 발송 설정이 필요합니다.")
        try:
            size = int(self.headers.get("Content-Length", "0"))
            if not 0 < size <= 16384 or self.headers.get_content_type() != "application/json":
                raise ValueError()
            fields = json.loads(self.rfile.read(size))
            values = [str(fields.get(k, "")).strip() for k in
                      ("organization", "name", "phone", "email", "program", "message")]
            if not all(values[:5]) or fields.get("privacy_consent") is not True:
                raise ValueError()
            if not re.fullmatch(r"[A-Za-z0-9.!#$%&'*+/=?^_`{|}~-]+@[A-Za-z0-9](?:[A-Za-z0-9.-]*[A-Za-z0-9])?\.[A-Za-z]{2,63}", values[3]) or len(values[3]) > 254:
                raise ValueError()
            if any(len(v) > 3000 for v in values) or any("\n" in v or "\r" in v for v in values[:5]):
                raise ValueError()
        except (ValueError, TypeError, AttributeError):
            return self.reply(400, "필수 입력 항목을 확인해 주세요.")
        with lock:
            now = time.time()
            ip = self.client_address[0]
            attempts[ip] = [t for t in attempts[ip] if now - t < 600]
            if len(attempts[ip]) >= 5:
                return self.reply(429, "잠시 후 다시 시도해 주세요.")
            attempts[ip].append(now)
        msg = EmailMessage()
        msg["From"] = user
        msg["To"] = RECIPIENT
        msg["Reply-To"] = values[3]
        msg["Subject"] = "[에디슨 시그니처] 수업·협력 문의"
        msg.set_content("\n".join(f"{k} : {v}" for k, v in zip(
            ("소속", "성함", "연락처", "이메일", "관심 분야", "문의 내용"), values))
            + "\n개인정보 수집·이용 동의 완료")
        try:
            with gmail_session(user, password) as smtp:
                smtp.send_message(msg)
        except smtplib.SMTPAuthenticationError:
            return self.reply(503, "Gmail 앱 비밀번호 인증에 실패했습니다. 관리자에게 문의해 주세요.")
        except (OSError, smtplib.SMTPException):
            return self.reply(502, "메일 서버 연결 또는 발송에 실패했습니다. 관리자에게 문의해 주세요.")
        self.reply(200, "문의가 전송되었습니다.")

    def log_message(self, format, *args):
        pass


if __name__ == "__main__":
    ThreadingHTTPServer(("0.0.0.0", 8080), Handler).serve_forever()
