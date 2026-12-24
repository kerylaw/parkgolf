import os
import smtplib
import ssl

user = os.environ.get("SMTP_USER", "")
password = os.environ.get("SMTP_PASSWORD", "")
print("Credentials present:", bool(user and password), flush=True)
for port in (465, 587):
    stage = "connect"
    smtp = None
    try:
        ctx = ssl.create_default_context()
        if port == 465:
            smtp = smtplib.SMTP_SSL("smtp.gmail.com", port, timeout=12, context=ctx)
        else:
            smtp = smtplib.SMTP("smtp.gmail.com", port, timeout=12)
            stage = "STARTTLS"
            smtp.starttls(context=ctx)
        stage = "EHLO"
        code, _ = smtp.ehlo()
        print(port, stage, code, flush=True)
        stage = "AUTH"
        password = "".join(password.split())
        smtp.user, smtp.password = user, password
        smtp.auth("LOGIN", smtp.auth_login, initial_response_ok=False)
        print(port, "AUTH OK", flush=True)
    except smtplib.SMTPResponseException as e:
        print(port, stage, type(e).__name__, e.smtp_code, flush=True)
    except (OSError, smtplib.SMTPException) as e:
        print(port, stage, type(e).__name__, flush=True)
    finally:
        if smtp:
            smtp.close()
