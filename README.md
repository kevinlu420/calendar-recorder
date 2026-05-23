# 日历记录器

一个基于 Node.js、Express 和 MySQL 的全栈日历记录器应用。

## 🌟 功能特性

- 📅 **直观的日历界面** - 轻松浏览和选择日期
- ✏️ **事件管理** - 创建、编辑、删除事件
- 🕐 **时间设置** - 为事件添加具体时间
- 📝 **详细描述** - 为事件添加详细说明
- 🎨 **现代化设计** - 响应式 UI，支持各种设备
- ⚡ **实时更新** - 事件变化即时反映

## 🚀 快速开始

### 前置要求
- Node.js (v14+)
- MySQL (v5.7+)
- npm

### 安装步骤

1. **克隆项目**
   ```bash
   cd calendar-recorder
   ```

2. **安装依赖**
   ```bash
   npm install
   ```

3. **配置数据库**
   ```bash
   mysql -u root -p
   > CREATE DATABASE calendar_db;
   ```

4. **配置环境变量**
   - 复制 `.env` 文件并修改数据库配置

5. **启动应用**
   ```bash
   npm start
   ```

6. **访问应用**
   ```
   http://localhost:3000
   ```

## 📚 详细文档

更多信息请查看 [部署文档](DEPLOYMENT.md)

### 目录结构

```
calendar-recorder/
├── public/
│   └── index.html          # 前端 HTML
├── server.js               # 主服务器文件
├── package.json            # 项目依赖配置
├── .env                    # 环境变量
├── DEPLOYMENT.md           # 部署文档（中文）
└── README.md               # 本文件
```

## 🔧 API 端点

| 方法 | 路径 | 说明 |
|------|------|------|
| GET | `/api/events/:date` | 获取特定日期的事件 |
| GET | `/api/events-month/:year/:month` | 获取月份事件 |
| POST | `/api/events` | 创建事件 |
| PUT | `/api/events/:id` | 更新事件 |
| DELETE | `/api/events/:id` | 删除事件 |

## 💻 开发模式

```bash
npm run dev
```

开发模式使用 nodemon，代码变化时自动重启服务器。

## 🛠️ 技术���

- **后端**: Node.js + Express.js
- **数据库**: MySQL
- **前端**: HTML5 + CSS3 + 原生 JavaScript
- **其他**: CORS, Body Parser, Dotenv

## 📖 常见问题

**Q: 如何修改端口？**
A: 在 `.env` 文件中修改 `PORT` 字段

**Q: 如何连接远程数据库？**
A: 在 `.env` 中修改 `DB_HOST` 为服务器地址

**Q: 如何备份数据？**
A: 使用 `mysqldump` 命令备份数据库

详见 [部署文档](DEPLOYMENT.md) 的 FAQ 部分。

## 📝 许可证

MIT

## 🎯 后续计划

- [ ] 用户认证功能
- [ ] 多用户支持
- [ ] 事件提醒
- [ ] 导出日历
- [ ] 暗色主题
- [ ] 移动应用版本

---

**开发于**: 2024-05-23

