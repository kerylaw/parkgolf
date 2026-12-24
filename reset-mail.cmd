@echo off
cd /d "%~dp0"
echo Uploading Gmail setup.
ssh.exe -T -o StrictHostKeyChecking=yes -o HostKeyAlias=221.164.18.177 kerylaw@192.168.200.101 "mkdir -p ~/edison-mail-setup && cd ~/edison-mail-setup && tar -xzf -" < mail-setup.tar.gz
if errorlevel 1 goto failed
echo Enter SSH password again if prompted, then enter the NEW Gmail app password.
ssh.exe -t -o StrictHostKeyChecking=yes -o HostKeyAlias=221.164.18.177 kerylaw@192.168.200.101 "cd ~/edison-mail-setup && RESET_MAIL_PASSWORD=1 sh setup-mail.sh"
if errorlevel 1 goto failed
echo Configuration updated. Run diagnose-mail.cmd to verify Gmail authentication.
pause
exit /b 0
:failed
echo Setup failed. See the terminal error.
pause
exit /b 1
