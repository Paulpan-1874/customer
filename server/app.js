import express from 'express';
import cors from 'cors';
import path from 'path';

const app = express();

// 中间件配置
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// 静态文件服务（如果需要）
app.use('/uploads', express.static(path.join(process.cwd(), 'server/uploads')));

// 路由配置
import apiRoutes from './routes/apiRoutes.js';
app.use('/api', apiRoutes);

// 基本路由测试
app.get('/', (req, res) => {
  res.json({ message: '服务器运行正常' });
});

// 错误处理中间件
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).send('服务器错误');
});

export default app;