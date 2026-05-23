# 项目结构说明

```
calendar-recorder/
│
├── 📄 配置文件
│   ├── package.json                 # NPM 项目配置和依赖项
│   ├── .env                         # 环境变量配置
│   ├── .gitignore                   # Git 忽略文件配置
│   ├── ecosystem.config.js          # PM2 生产部署配置
│   ├─�� Dockerfile                   # Docker 镜像构建文件
│   └── docker-compose.yml           # Docker Compose 一键启动配置
│
├── 📂 应用源代码
│   ├── server.js                    # 主服务器文件（Express 应用）
│   │   ├── 初始化 MySQL 连接池
│   │   ├── 定义 RESTful API 路由
│   │   ├── 自动创建数据库表
│   │   └── 启动 HTTP 服务器
│   │
│   └── public/                      # 前���静态文件目录
│       └── index.html               # 单页应用（SPA）
│           ├── 日历组件（HTML）
│           ├── 样式表（CSS）
│           ├── 客户端逻辑（JavaScript）
│           ├── API 请求处理
│           └── 事件管理 UI
│
├���─ 📚 数据库文件
│   └── database.sql                 # MySQL 初始化脚本
│       ├── 创建数据库
│       ├── 创建 events 表
│       ├── 创建索引
│       └── 导入示例数据
│
└── 📖 文档文件
    ├── README.md                    # 项目简介
    ├── QUICKSTART_CN.md             # 快速开始指南（5分钟）
    ├── DEPLOYMENT.md                # 详细部署文档（中文）
    ├── DOCKER_DEPLOYMENT.md         # Docker 部署指南
    └── PROJECT_STRUCTURE.md         # 本文件（项目结构说明）
```

---

## 文件详细说明

### 核心应用文件

#### `server.js` (主文件)

**职责**: 
- HTTP 服务器启动
- 数据库连接管理
- API 路由处理

**主要功能**:
```javascript
// 1. Express 服务器初始化
const app = express();

// 2. MySQL 连接池配置
const pool = mysql.createPool({ ... });

// 3. 数据库初始化（自动创建表）
async function initDatabase() { ... }

// 4. API 路由
app.get('/api/events/:date', ...)      // 查询事件
app.post('/api/events', ...)            // 创建事件
app.put('/api/events/:id', ...)         // 更新事件
app.delete('/api/events/:id', ...)      // 删除事件

// 5. 启动服务器
app.listen(PORT, ...)
```

**包含的路由**:
- `GET /` - 返回主页 HTML
- `GET /api/events/:date` - 获取特定日期的所有事件
- `GET /api/events-month/:year/:month` - 获取月份的所有事件
- `POST /api/events` - 创建新事件
- `PUT /api/events/:id` - 更新事件
- `DELETE /api/events/:id` - 删除事件

#### `public/index.html` (前端页面)

**结构**:
```
HTML5 页面
├── <head>
│   ├── 元标签（字符集、视口）
│   ├── 样式表（内联 CSS）
│   └── <title>日历记录器</title>
├── <body>
│   ├── 导航/头部 (.header)
│   │   ├── 标题
│   │   └── 子标题
│   ├── 主容器 (.container)
│   │   ├── 左栏：日历组件
│   │   │   ├── 月份导航
│   ���   │   ├── 星期标题
│   │   │   └── 日期网格
│   │   └── 右栏：事件管理
│   │       ├── 添加事件表单
│   │       └── 事件列表
│   └── <script>
│       ├── 日历渲染函数
│       ├��─ 事件 CRUD 操作
│       ├── API 调用
│       └── DOM 事件监听
```

**关键 JavaScript 函数**:
- `renderCalendar()` - 生成日历视图
- `selectDate()` - 切换选中日期
- `addEvent()` - 提交新事件
- `deleteEvent()` - 删除事件
- `loadEventsForDate()` - 加载特定日期的事件
- `nextMonth()` / `previousMonth()` - 切换月份

### 配置文件

#### `package.json`

定义项目元数据和依赖:
```json
{
  "dependencies": {
    "express": "Web 框架",
    "mysql2": "MySQL 驱动",
    "body-parser": "请求体解析",
    "cors": "跨域资源共享",
    "dotenv": "环境变量管理"
  },
  "scripts": {
    "start": "npm start      开发模式启动",
    "dev": "npm run dev      带热重载的开发"
  }
}
```

#### `.env`

环境变量配置:
```env
DB_HOST=localhost              # 数据库地址
DB_USER=root                   # 数据库用户
DB_PASSWORD=                   # 数据库密码
DB_NAME=calendar_db            # 数据库名称
PORT=3000                      # 应用端口
NODE_ENV=development           # 运行环境
```

**敏感消息**: 此文件包含敏感信息，不应提交到版本控制。

#### `ecosystem.config.js`

PM2 进程管理配置:
```javascript
module.exports = {
  apps: [{
    name: 'calendar-recorder',
    script: './server.js',
    instances: 'max',           // 自适应 CPU 核数
    exec_mode: 'cluster',       // 集群模式
    error_file: './logs/err.log',
    out_file: './logs/out.log'
  }]
}
```

用途: 在生产环境中使用，提供自动重启、集群数、日志管理等功能。

### Docker 文件

#### `Dockerfile`

Docker 镜像定义:
```dockerfile
FROM node:18-alpine           # 使用轻量级 Node.js 镜像
WORKDIR /app                  # 设置工作目录
COPY package*.json ./         # 复制依赖文件
RUN npm install               # 安装依赖
COPY . .                      # 复制应用代码
EXPOSE 3000                   # 暴露端口
CMD ["node", "server.js"]     # 启动命令
```

#### `docker-compose.yml`

一键启动配置（MySQL + 应用）:
```yaml
services:
  mysql:                 # MySQL 数据库服务
    image: mysql:8.0
    environment:
      MYSQL_ROOT_PASSWORD: password
      MYSQL_DATABASE: calendar_db
    
  app:                   # Node.js 应用服务
    build: .
    ports:
      - "3000:3000"
    depends_on:
      - mysql            # 依赖 MySQL 启动后才启动
```

### 数据库文件

#### `database.sql`

MySQL 初始化脚本:
```sql
CREATE DATABASE calendar_db;
USE calendar_db;

CREATE TABLE events (
  id INT AUTO_INCREMENT PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  description TEXT,
  date DATE NOT NULL,
  time TIME,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_date ON events(date);
```

---

## 数据流图

### 添加事件流程

```
用户操作
  ↓
HTML 表单提交
  ↓
JavaScript 事件监听 (addEvent)
  ↓
调用 fetch API → POST /api/events
  ↓
server.js 接收请求
  ↓
验证数据
  ↓
执行 MySQL INSERT 语句
  ↓
返回新事件信息 (201 Created)
  ↓
前端收到响应
  ↓
刷新事件列表
  ↓
UI 更新显示新事件
```

### 查询事件流程

```
用户选择日期
  ↓
JavaScript 调用 selectDate()
  ↓
发送 fetch → GET /api/events/YYYY-MM-DD
  ↓
server.js 查询 MySQL
  ↓
SELECT * FROM events WHERE date = ?
  ↓
返回事件数组
  ↓
前端渲染事件列表
  ↓
UI 显示该日期的所有事件
```

---

## 技术栈详解

| 层 | 技术 | 作用 |
|----|------|------|
| **前端展示层** | HTML5 | 页面结构 |
| | CSS3 | 样式和响应式设计 |
| | JavaScript ES6+ | 交互逻辑和 DOM 操作 |
| **前后端通信** | Fetch API | HTTP 请求 |
| | CORS middleware | 跨域资源共享 |
| **应用层** | Express.js | Web 服务器框架 |
| | Node.js | JavaScript 运行时 |
| **数据访问层** | mysql2 | MySQL 数据库驱动 |
| | 连接池 | 连接管理和复用 |
| **数据存储层** | MySQL 8.0 | 关系型数据库 |
| **部署** | Docker | 容器化 |
| | Docker Compose | 多容器编排 |
| | PM2 | 进程管理 |

---

## 开发工作流

### 本地开发

1. **启动 MySQL**
   ```bash
   mysql -u root -p
   ```

2. **启动应用**
   ```bash
   npm run dev
   ```

3. **访问应用**
   ```
   http://localhost:3000
   ```

### 部署流程

**开发环境** → **测试环境** → **生产环境**

- 测试环境: 使用 `npm start`
- 生产环境: 使用 Docker Compose 或 PM2

---

## 扩展建议

### 功能扩展
- ✅ 添加用户认证（JWT）
- ✅ 实现多用户支持
- ✅ 添加事件提醒功能
- ✅ 支持事件重复
- ✅ 导出日历（iCal/PDF）
- ✅ 实时通知（WebSocket）

### 技术优��
- ✅ 添加缓存层（Redis）
- ✅ 数据库读写分离
- ✅ API 版本控制
- ✅ 速率限制
- ✅ 更详细的日志记录
- ✅ 单元测试和集成测试

### 部署优化
- ✅ 使用 Kubernetes 编排
- ✅ 配置自动扩展
- ✅ 设置监控告警
- ✅ 实现 CI/CD 流程
- ✅ 使用 CDN 加速

---

**最后更新**: 2024-05-23

