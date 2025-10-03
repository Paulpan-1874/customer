// 简单的数据库测试脚本
import { connectDB } from './config/db.js';
import User from './models/User.js';

const testDatabase = async () => {
  try {
    console.log('开始测试数据库连接...');
    
    // 连接数据库
    await connectDB();
    
    console.log('测试创建用户...');
    // 创建一个测试用户
    const user = await User.create({
      username: 'testuser',
      email: 'test@example.com'
    });
    
    console.log('用户创建成功:', user.toJSON());
    
    // 查询所有用户
    const users = await User.findAll();
    console.log('查询所有用户:', users.length);
    
    // 删除测试用户
    await user.destroy();
    console.log('测试用户已删除');
    
    console.log('数据库测试完成！');
  } catch (error) {
    console.error('数据库测试失败:', error);
  } finally {
    // 退出进程
    process.exit(0);
  }
};

testDatabase();