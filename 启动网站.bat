@echo off
chcp 65001 >nul
title 石家庄铁道大学信息科学与技术学院官方网站 - 本地一键启动
echo ============================================================
echo   石家庄铁道大学信息科学与技术学院 官方网站改版作品
echo   “智构新页 数启风华”网页设计大赛参赛作品
echo ============================================================
echo.

where node >nul 2>nul
if %errorlevel% neq 0 (
    echo [错误] 未检测到 Node.js 环境，请先安装 Node.js 18+ (https://nodejs.org)
    echo 或直接打开 dist\index.html / 使用任意静态服务器托管 dist 目录。
    pause
    exit /b 1
)

if not exist "node_modules" (
    echo [1/2] 首次运行，正在安装依赖包...
    call npm install
)

echo [2/2] 正在启动本地演示服务 (默认地址: http://localhost:5173)...
echo 提示：浏览器打开后可体验 Ctrl+K 全站检索、SSO 一键登录与 CMS 运维后台！
echo 按 Ctrl+C 可停止服务。
echo.
start "" "http://localhost:5173"
call npm run dev
pause
