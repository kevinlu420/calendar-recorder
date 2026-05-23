# 日历记录器 - 部署文档

## 项目概述

这是一个基于 Node.js、Express 和 MySQL 的日历记录器应用。用户可以创建、查看、编辑和删除日历事件，支持按日期和月份查询事件。

### 技术栈
- **后端框架**: Node.js + Express.js
- **数据库**: MySQL
- **前端**: HTML5 + CSS3 + JavaScript
- **包管理**:npm

---

## 功能特性

✅ **日历视图** - 直观的日期选择界面
✅ **事件管理** - 创建、查看、删除事件
✅ **事件详情** - 支持标题、时间、描述
✅ **实时更新** - 自动刷新事件列表
✅ **响应式设计** - 支持桌面和移动设备

---

## 系统要求

- **操作系统**: Windows / macOS / Linux
- **Node.js**: v14.0 或更高版本
- **MySQL**: v5.7 或更高版本（推荐 v8.0）
- **NPM**: v6.0 或更高版本

---

## 安装步骤

### 1. 前置要求

#### 安装 Node.js
访问 [Node.js 官网](https://nodejs.org/) 下载并安装最新的 LTS 版本。

#### 安装 MySQL
访问 [MySQL 官网](https://www.mysql.com/downloads/) 下载并安装 MySQL Server。

**Windows 用户推荐**:
- 下载 MySQL Installer (msi)
- 在安装过程中设置根用户密码
- 配置 MySQL 为 Windows 服务

### 2. 创建数据库

启动 MySQL 命令行工具，执行以下命令：

```sql
-- 创建数据库
CREATE DATABASE calendar_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- 使用数据库
USE calendar_db;

-- 表会由应用自动创建
```

### 3. 克隆或下载项目

```bash
# 方式一：直接进入项目目录
cd calendar-recorder

# 方式二：如果需要克隆代码库
# git clone <repository-url>
# cd calendar-recorder
```

### 4. 安装依赖

在项目根目录执行：

```bash
npm install
```

此命令会安装 `package.json` 中列出的所有依赖包：
- express
- mysql2
- body-parser
- dotenv
- cors
- nodemon (开发依赖)

### 5. 配置环境变量

在项目根目录创建 `.env` 文件，内容如下：

```env
# MySQL 数据库配置
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=你的MySQL密码
DB_NAME=calendar_db

# 服务器配置
PORT=3000
NODE_ENV=development
```

**说明**:
- `DB_HOST`: MySQL 服务器地址（本地为 localhost）
- `DB_USER`: MySQL 用户名（默认为 root）
- `DB_PASSWORD`: MySQL 密码（首次安装时设置）
- `DB_NAME`: 数据库名称
- `PORT`: 应用运行端口
- `NODE_ENV`: 运行环境（development 或 production）

### 6. 启动应用

#### 开发模式（含自动重启）

```bash
npm run dev
```

#### 生产模式

```bash
npm start
```

应用启���后，控制台会显示：
```
服务器运行在 http://localhost:3000
数据库初始化成功！
```

### 7. 访问应用

打开浏览器，访问：
```
http://localhost:3000
```

---

## 使用指南

### 基本操作

#### 1. 浏览日历
- 使用左右箭头按钮切换月份
- 红色边框表示有��件的日期
- 蓝色背景表示今天
- 点击日期选择特定日期

#### 2. 添加事件
1. 在右侧面板选择日期（或直接在日历点击）
2. 输入事件标题（必填）
3. 选择事件时间（可选）
4. 输入事件描述（可选）
5. 点击"添加事件"按钮

#### 3. 查看事件
- 选择日期后，下方会显示该日期的所有事件
- 事件按时间顺序排列
- 显示事件的标题、时间和描述

#### 4. 删除事件
- 在事件右上角点击"删除"按钮
- 确认删除操作后事件将被永久删除

---

## API 接口文档

### 获取特定日期的事件

**请求**:
```
GET /api/events/:date
```

**参数**:
- `date` (string): 日期，格式 YYYY-MM-DD

**示例**:
```bash
curl http://localhost:3000/api/events/2024-05-23
```

**响应**:
```json
[
  {
    "id": 1,
    "title": "工作会议",
    "description": "讨论Q2计划",
    "date": "2024-05-23",
    "time": "14:30",
    "created_at": "2024-05-23T10:00:00Z",
    "updated_at": "2024-05-23T10:00:00Z"
  }
]
```

### 获取月份的所有事件

**请求**:
```
GET /api/events-month/:year/:month
```

**参数**:
- `year` (number): 年份
- `month` (number): 月份（1-12）

**示例**:
```bash
curl http://localhost:3000/api/events-month/2024/5
```

### 创建事件

**请求**:
```
POST /api/events
Content-Type: application/json
```

**请求体**:
```json
{
  "title": "事件标题",
  "description": "事件描述",
  "date": "2024-05-23",
  "time": "14:30"
}
```

**响应** (201 Created):
```json
{
  "id": 1,
  "title": "事件标题",
  "description": "事件描述",
  "date": "2024-05-23",
  "time": "14:30"
}
```

### 更新事件

**请求**:
```
PUT /api/events/:id
Content-Type: application/json
```

**参数**:
- `id` (number): 事件 ID

**请求体**:
```json
{
  "title": "更新的标题",
  "description": "更新的描述",
  "date": "2024-05-24",
  "time": "15:30"
}
```

### 删除事件

**请求**:
```
DELETE /api/events/:id
```

**参数**:
- `id` (number): 事件 ID

**响应**:
```json
{
  "message": "事件删除成功"
}
```

---

## 数据库结构

### events 表

| 字段 | 类型 | 说明 |
|------|------|------|
| id | INT | 主键，自动递增 |
| title | VARCHAR(255) | 事件标题（必填） |
| description | TEXT | 事件描述 |
| date | DATE | 事件日期（必填） |
| time | TIME | 事件时间 |
| created_at | TIMESTAMP | 创建时间 |
| updated_at | TIMESTAMP | 更新时间 |

---

## 常见问题

### Q1: 启动时报"Cannot find module 'express'"

**解决方案**:
```bash
npm install
```
确保所有依赖都已安装。

### Q2: 无法连接到数据库

**检查清单**:
1. 确认 MySQL 服务已启动
   - Windows: 打开服务管理器检查 MySQL80 服务
   - macOS: 检查系统偏好设置
   - Linux: `sudo systemctl status mysql`

2. 验证数据库连接参数
   ```bash
   mysql -h localhost -u root -p
   ```

3. 检查 `.env` 文件中的数据库配置

### Q3: 端口 3000 已被占用

**解决方案**:
在 `.env` 文件中更改 PORT：
```env
PORT=3001
```

### Q4: 如何修改数据库密码

**解决方案**:
1. 更新 `.env` 文件中的 `DB_PASSWORD`
2. 重启应用

### Q5: 如何备份数据

**MySQL 备份**:
```bash
mysqldump -u root -p calendar_db > backup.sql
```

**恢复备份**:
```bash
mysql -u root -p calendar_db < backup.sql
```

---

## 部署到生产环境

### 1. 服务器准备

选择适合的服务器供应商（如阿里云、腾讯云、AWS 等）。

**系统要求**:
- 至少 1GB 内存
- 至少 10GB 存储空间
- 稳定的网络连接

### 2. 安装依赖

```bash
# 更新系统
sudo apt-get update && sudo apt-get upgrade -y

# 安装 Node.js
curl -fsSL https://deb.nodesource.com/setup_16.x | sudo -E bash -
sudo apt-get install -y nodejs

# 安装 MySQL
sudo apt-get install -y mysql-server

# 安装 PM2（进程管理器）
sudo npm install -g pm2
```

### 3. 配置 MySQL

```bash
# 启动 MySQL
sudo systemctl start mysql

# 创建数据库
mysql -u root -p
  > CREATE DATABASE calendar_db;
  > EXIT;
```

### 4. 克隆和部署项目

```bash
# 克隆项目
git clone <repository-url> calendar-recorder
cd calendar-recorder

# 安装依赖
npm install

# 创建 .env 文件
nano .env
```

### 5. 使用 PM2 启动应用

```bash
# 启动应用
pm2 start server.js --name "calendar-recorder"

# 设置开机自启
pm2 startup
pm2 save

# 查看日志
pm2 logs calendar-recorder
```

### 6. 配置 Nginx 反向代理

创建 `/etc/nginx/sites-available/calendar-recorder`:

```nginx
server {
    listen 80;
    server_name your-domain.com;

    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```

启用配置：
```bash
sudo ln -s /etc/nginx/sites-available/calendar-recorder /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl restart nginx
```

### 7. 配置 SSL 证书（HTTPS）

使用 Let's Encrypt:
```bash
sudo apt-get install -y certbot python3-certbot-nginx
sudo certbot --nginx -d your-domain.com
```

---

## 故障排除

### 日志查看

**开发环境**:
```bash
# 查看控制台输出
npm run dev
```

**生产环境**:
```bash
pm2 logs calendar-recorder
```

### 性能优化建议

1. **数据库索引**
   ```sql
   CREATE INDEX idx_date ON events(date);
   CREATE INDEX idx_user_date ON events(date, time);
   ```

2. **缓存配置**
   在 server.js 中添加缓存头：
   ```javascript
   app.use((req, res, next) => {
     if (req.path.startsWith('/static/')) {
       res.setHeader('Cache-Control', 'public, max-age=3600');
     }
     next();
   });
   ```

3. **连接池优化**
   调整 `connectionLimit` 参数应对高并发。

---

## 安全建议

1. **更改默认密码**
   - 及时修改 MySQL root 密码
   - 设置强密码策略

2. **环境变量保护**
   - 不要将 `.env` 文件提交到版本控制
   - 在 `.gitignore` 中添加 `.env`

3. **输入验证**
   - 应用已实现基本验证
   - 生产环境建议添加更多安全检查

4. **HTTPS 配置**
   - 生产环境强制使用 HTTPS
   - 定期更新 SSL 证书

5. **定期备份**
   - 每日备份数据库
   - 制定恢复计划

---

## 技术支持

如遇到问题，请检查：
1. 系统日志
2. MySQL 日志
3. Node.js 应用日志
4. 网络连接状态

---

## 更新日志

### 版本 1.0.0 (2024-05-23)
- ✅ 初始���本发布
- ✅ 基础日历功能
- ✅ 事件增删改查
- ✅ MySQL 数据库集成
- ✅ RESTful API
- ✅ 响应式UI设计

---

## 许可证

MIT License

---

**最后更新**: 2024-05-23
**维护者**: 开发团队

