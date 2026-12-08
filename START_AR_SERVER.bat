@echo off
title Pelayan WebAR - DBS10072 Jek Hidraulik Pascal
cd /d "%~dp0"
echo ====================================================================
echo   PELAYAN WEBAR TEMPATAN - BUKU SAINS DBS10072 (BAB 5 M/S 29)
echo ====================================================================
echo.
echo   Buka pautan ini pada pelayar web (Chrome / Edge):
echo     http://localhost:8080/index.html
echo.
echo   Tekan CTRL + C untuk menutup pelayan apabila selesai.
echo ====================================================================
start "" http://localhost:8080/index.html
python -m http.server 8080
pause
