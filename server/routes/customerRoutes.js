import express from 'express';
import {
  getAllCustomers,
  getCustomerById,
  createCustomer,
  updateCustomer,
  deleteCustomer,
  bulkCreateCustomers
} from '../controllers/customerController.js';

const router = express.Router();

// 定义客户相关路由
router.get('/', getAllCustomers);       // 获取所有客户
router.get('/:id', getCustomerById);    // 获取单个客户
router.post('/', createCustomer);       // 创建新客户
router.post('/bulk', bulkCreateCustomers); // 批量创建客户
router.put('/:id', updateCustomer);     // 更新客户
router.delete('/:id', deleteCustomer);  // 删除客户

export default router;