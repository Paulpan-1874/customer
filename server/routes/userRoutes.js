import express from 'express';
import {
  getAllUsers,
  getUserById,
  createUser,
  updateUser,
  deleteUser
} from '../controllers/userController.js';

const router = express.Router();

// 定义用户相关路由
router.get('/', getAllUsers);       // 获取所有用户
router.get('/:id', getUserById);    // 获取单个用户
router.post('/', createUser);       // 创建新用户
router.put('/:id', updateUser);     // 更新用户
router.delete('/:id', deleteUser);  // 删除用户

export default router;