@echo off
rem Dang lai ban web (thu muc app) len GitHub Pages: tach app/ thanh nhanh gh-pages roi day len.
rem Chay sau khi da commit thay doi tren nhanh main. Nho tang VERSION trong app\sw.js khi sua noi dung.
cd /d "%~dp0.."
git subtree split --prefix app -b gh-pages-tmp || goto :err
git push -f origin gh-pages-tmp:gh-pages || goto :err
git branch -D gh-pages-tmp
echo Da dang ban web. GitHub Pages se cap nhat sau 1-2 phut.
exit /b 0
:err
echo Dang ban web that bai.
exit /b 1
