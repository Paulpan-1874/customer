import { DataTypes } from 'sequelize';
import sequelize from '../config/db.js';

// 定义客户模型
const Customer = sequelize.define('Customer', {
  // 主键
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true,
  },
  // 店名
  shopName: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: true,
  },
  // 电话号码
  phoneNumber: {
    type: DataTypes.STRING,
    allowNull: false,
    validate: {
      isNumeric: true,
    },
  },
  // 地址
  address: {
    type: DataTypes.STRING,
    allowNull: false,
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

export default Customer;