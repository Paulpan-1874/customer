import express from 'express';
import cors from 'cors';
import { connectDB } from './config/db.js';
import app from './app.js';

// 连接数据库
connectDB();

// 设置端口
const PORT = process.env.PORT || 5000;

// 启动服务器
app.listen(PORT, () => {
  console.log(`服务器运行在 http://localhost:${PORT}`);
});