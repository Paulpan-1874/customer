import { DataTypes } from 'sequelize';
import sequelize from '../config/db.js';

// 定义用户模型
const User = sequelize.define('User', {
  // 主键
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true,
  },
  // 用户名
  username: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: true,
  },
  // 电子邮件
  email: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: true,
    validate: {
      isEmail: true,
    },
  },
  // 创建时间
  createdAt: {
    type: DataTypes.DATE,
    defaultValue: DataTypes.NOW,
  },
  // 更新时间
  updatedAt: {
    type: DataTypes.DATE,
    defaultValue: DataTypes.NOW,
  },
});

export default User;