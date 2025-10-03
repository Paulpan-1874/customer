import express from 'express';
import userRoutes from './userRoutes.js';
import customerRoutes from './customerRoutes.js';

const router = express.Router();

// 用户路由
router.use('/users', userRoutes);

// 客户路由
router.use('/customers', customerRoutes);

// 可以在这里添加其他API路由

// 基本API测试路由
router.get('/', (req, res) => {
  res.json({ message: 'API 接口运行正常' });
});

export default router;