# Gmail 문의 메일 설정

수신자는 kerylaw73@gmail.com입니다. Gmail SMTP 발송용 계정에서 2단계 인증을 설정하고 앱 비밀번호를 발급합니다.

서버의 /home/kerylaw/.config/edison-mail.env 파일에 SMTP_USER와 SMTP_PASSWORD를 설정합니다. 파일 권한은 600으로 제한하고 Git에 추가하지 않습니다. 일반 Google 계정 비밀번호를 사용하지 않습니다.

mail-compose.yml 실행 시 EDISON_SITE에 기존 웹서버의 사이트 마운트 경로를 지정합니다. 메일 컨테이너를 시작한 뒤 기존 edison-parkgolf 컨테이너를 edison-mail-network에 연결하고 nginx-mail.conf를 /etc/nginx/conf.d/default.conf로 적용합니다. 기존 설정을 백업하고 nginx -t 검사 후 reload합니다.

상태 확인 경로는 /api/contact/status입니다. ready 응답 후 실제 문의 폼에서 동의하고 전송합니다. SMTP 인증 정보가 없으면 전송 버튼은 비활성화됩니다. 배포 전 테스트 환경에서 수신 여부를 확인합니다.
