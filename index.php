<?php
// 轻量入口：直接输出现有的 index.html 内容，便于无缝切换为 PHP 工程
// 部署时将本项目放到服务器根目录或子目录即可访问本页面
header('Content-Type: text/html; charset=utf-8');
readfile(__DIR__ . '/index.html');
?>


