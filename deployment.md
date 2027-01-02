# 배포 안내

## Netlify 운영 사이트

운영 주소는 [https://edison-pg.netlify.app](https://edison-pg.netlify.app)입니다.
Netlify 프로젝트 `edison-pg`는 GitHub의
[kerylaw/parkgolf](https://github.com/kerylaw/parkgolf) 저장소에서 배포합니다.
`main` 브랜치에 변경 사항을 푸시한 뒤 Netlify의 Deploys에서
운영 배포가 완료되었는지 확인합니다.

확인 당시 메인, 주요 서브페이지, 이미지, CSS, 동영상은 정상 응답했습니다.
문의 페이지도 열리지만 `/api/contact/status`는 HTTP 404를 반환했습니다.
Netlify 운영 사이트의 문의 메일 발송은 아직 연결되지 않았습니다.
메일 전송을 사용하려면 Netlify Functions 등 서버 기능과 메일 서비스 인증을
별도로 구성해야 합니다. 인증 정보는 환경 변수에 저장하고 Git에 올리지 않습니다.

## 학교 서버

학교 서버의 내부 주소는 `192.168.200.102`입니다.
사이트는 `http://192.168.200.102:8088/`에서 접속합니다.

공유기의 TCP 8088 포트 전달 대상은 `192.168.200.102:8088`로 설정합니다.
공인 IP가 `125.240.205.19`인 동안 외부 접속 주소는
`http://125.240.205.19:8088/`입니다. 공유기에서 전달 규칙을 적용한 뒤
학교 외부 네트워크에서 접속하세요. 공인 IP는 변경될 수 있습니다.

Windows에서 사이트를 배포할 때는 배포 패키지를 만든 뒤
`deploy-site.cmd`를 실행합니다. SSH 인증은 서버에서 요구하는 방식으로
직접 입력합니다. 배포 후 메인 페이지와 문의 페이지를 확인합니다.
메일 설정은 [mail-setup.md](mail-setup.md)를 참고하세요.
