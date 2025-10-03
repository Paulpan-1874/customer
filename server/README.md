# 服务器说明

这是一个基于Express和SQLite的后端服务器，用于支持Vite React项目。

## 功能特性

- Express框架提供Web服务
- SQLite数据库存储数据
- Sequelize ORM进行数据库操作
- CORS支持跨域请求
- 用户管理API示例

## 目录结构

```
server/
├── index.js           # 服务器入口文件
├── app.js             # Express应用配置
├── config/
│   └── db.js          # 数据库配置
├── models/
│   └── User.js        # 用户数据模型
├── controllers/
│   └── userController.js  # 用户控制器
├── routes/
│   ├── apiRoutes.js   # 主API路由
│   └── userRoutes.js  # 用户相关路由
└── database.sqlite    # SQLite数据库文件（自动生成）
```

## 安装依赖

在项目根目录下运行：

```bash
npm install
```

## 启动服务器

### 生产模式

```bash
npm run server
```

### 开发模式（使用nodemon自动重启）

```bash
npm run server:dev
```

服务器将运行在 http://localhost:5000

## API端点

### 基础测试

- GET `/`: 检查服务器是否运行正常
- GET `/api`: 检查API是否运行正常

### 用户管理

- GET `/api/users`: 获取所有用户
- GET `/api/users/:id`: 获取单个用户
- POST `/api/users`: 创建新用户
- PUT `/api/users/:id`: 更新用户
- DELETE `/api/users/:id`: 删除用户

## 数据模型

### 用户模型 (User)

- `id`: 整数，主键，自增
- `username`: 字符串，用户名，唯一
- `email`: 字符串，电子邮件，唯一
- `createdAt`: 日期，创建时间
- `updatedAt`: 日期，更新时间

## 注意事项

- 数据库文件 `database.sqlite` 会在首次启动服务器时自动创建
- 请确保已将数据库文件添加到`.gitignore`中，避免将敏感数据提交到版本控制系统
- 在生产环境中，建议使用更强大的数据库，如PostgreSQL或MySQL