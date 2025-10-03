import { Sequelize } from 'sequelize';
import path from 'path';

// 创建Sequelize实例，连接SQLite数据库
const sequelize = new Sequelize({
  dialect: 'sqlite',
  storage: path.join(process.cwd(), 'server', 'database.sqlite'),
  logging: false, // 设置为true可以查看SQL日志
});

// 连接数据库的函数
export const connectDB = async () => {
  try {
    await sequelize.authenticate();
    console.log('SQLite数据库连接成功');
    
    // 同步模型到数据库
    await sequelize.sync({ alter: true });
    console.log('数据库模型同步完成');
  } catch (error) {
    console.error('数据库连接失败:', error);
    process.exit(1);
  }
};

export default sequelize;