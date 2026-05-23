# 快速开始指南 (5分钟上手)

## 前置条件

确保已安装：
- **Node.js** 和 npm (从 https://nodejs.org 下载)
- **MySQL** (从 https://www.mysql.com 下载)

## 步骤 1: 准备数据库 (1分钟)

打开 MySQL 命令行工具，执行：

```sql
CREATE DATABASE calendar_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
```

然后退出。

## 步骤 2: 项目初始化 (2分钟)

在命令行中进入项目目录：

```bash
cd calendar-recorder
```

安装依赖包：

```bash
npm install
```

## 步骤 3: 配置连接 (1分钟)

确保 `.env` 文件中的 MySQL 信息正确：

```env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=你的MySQL密码
DB_NAME=calendar_db
PORT=3000
```

如果 MySQL root 用户没有密码，保持 `DB_PASSWORD` 为空。

## 步骤 4: 启动应用 (1分钟)

```bash
npm start
```

看到以下消息说明启动成功：
```
服务器运行在 http://localhost:3000
数据库初始化成功！
```

## 步骤 5: 使用应用

打开浏览器，访问：
```
http://localhost:3000
```

现在可以开始使用日历记录器了！

---

## 常用操作

### 开发模式（带热重载）

```bash
npm run dev
```

### 访问本地应用

```
http://localhost:3000
```

### 添加事件

1. 在日历上点击日期
2. 填写事件标题、时间、描述
3. 点击"添加事件"

### 删除事件

1. 在事件列表中找到要删除的事件
2. 点击事件右上角的"删除"按钮

### 查看不同月份

使用日历头部的"← 上月"和"下月 →"按钮切换月份

---

## 遇到问题？

**问题**: 无法启动  
**解决**: 检查 MySQL 是否启动，`.env` 配置是否正确

**问题**: 页面空白  
**解决**: 打开浏览器控制台 (F12)，查看错误信息

**问题**: 怎么停止应用  
**解决**: 在命令行中按 `Ctrl + C`

---

## 下一步

- 查看 [DEPLOYMENT.md](DEPLOYMENT.md) 了解详细文档
- 查看 [README.md](README.md) 了解完整功能

祝使用愉快! 🎉

