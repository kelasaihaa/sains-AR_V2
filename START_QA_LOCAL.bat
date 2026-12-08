@echo off
cd /d "%~dp0"
echo WEBAR-04.5 - LOCAL QA ONLY
 echo Open http://localhost:8083/QA_START.html in Chrome or Edge after server starts.
python qa_server.py
pause
