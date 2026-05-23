# Docker 和容器化部署指南

## 使用 Docker 快速启动

### 前置要求

- Docker (https://www.docker.com)
- Docker Compose

### 方式一: 使用 Docker Compose (推荐)

最简单的方式，一行命令启动整个应用栈（包括 MySQL 和 Node.js 应用）。

#### 步骤

1. **克隆项目**
   ```bash
   cd calendar-recorder
   ```

2. **启动所有服务**
   ```bash
   docker-compose up -d
   ```

3. **查看容器状态**
   ```bash
   docker-compose ps
   ```

4. **访问应用**
   ```
   http://localhost:3000
   ```

5. **查看日志**
   ```bash
   # 查看所有服务日志
   docker-compose logs -f
   
   # 只查看应用日志
   docker-compose logs -f app
   
   # 只查看数据库日志
   docker-compose logs -f mysql
   ```

6. **停止服务**
   ```bash
   docker-compose down
   ```

7. **完全清理（包括数据）**
   ```bash
   docker-compose down -v
   ```

---

### 方式二: 独立 Docker 命令

如果不想使用 Docker Compose。

#### 1. 启动 MySQL 容器

```bash
docker run -d \
  --name calendar_mysql \
  -e MYSQL_ROOT_PASSWORD=your_password \
  -e MYSQL_DATABASE=calendar_db \
  -p 3306:3306 \
  mysql:8.0
```

#### 2. 初始化数据库

```bash
docker exec -i calendar_mysql mysql -u root -pyour_password calendar_db < database.sql
```

#### 3. 构建应用镜像

```bash
docker build -t calendar-recorder:1.0 .
```

#### 4. 启动应用容器

```bash
docker run -d \
  --name calendar_app \
  --link calendar_mysql:mysql \
  -p 3000:3000 \
  -e DB_HOST=mysql \
  -e DB_USER=root \
  -e DB_PASSWORD=your_password \
  -e DB_NAME=calendar_db \
  calendar-recorder:1.0
```

#### 5. 访问应用

```
http://localhost:3000
```

---

## 云平台部署

### 阿里云部署指南

#### 1. 创建 ECS 实例

- **镜像**: Ubuntu 20.04 或 CentOS 8
- **规格**: 最小 2GB 内存，1Mbps 吞吐量
- **存储**: 最小 40GB

#### 2. 连接到 ECS

```bash
ssh -i your_key.pem root@your_instance_ip
```

#### 3. 安装 Docker

```bash
# 更新软件包
apt-get update && apt-get upgrade -y

# 安装 Docker
curl -fsSL https://get.docker.com -o get-docker.sh
sh get-docker.sh

# 启动 Docker 服务
systemctl start docker
systemctl enable docker

# 安装 Docker Compose
sudo curl -L "https://github.com/docker/compose/releases/latest/download/docker-compose-$(uname -s)-$(uname -m)" -o /usr/local/bin/docker-compose
chmod +x /usr/local/bin/docker-compose
```

#### 4. 部署应用

```bash
# 克隆项目
git clone <your_repository_url> calendar-recorder
cd calendar-recorder

# 启动应用
docker-compose up -d

# 查看日志
docker-compose logs -f
```

#### 5. 配置域名和 SSL

- 在阿里云控制台配置域名解析
- 使用 Let's Encrypt 配置 HTTPS：

```bash
# 在 docker-compose.yml 中的 Nginx 服务中配置 SSL
docker-compose down
# 编辑 docker-compose.yml，添加 Nginx 服务
docker-compose up -d
```

---

### AWS 部署指南

#### 1. 使用 Amazon ECS

优点：完全托管的容器服务，无需管理服务器。

1. 在 AWS 控制台创建 ECS 集群
2. 创建任务定义，使用已有的 Docker 镜像
3. 创建服务，从任务定义启动容器
4. 配置 Application Load Balancer

#### 2. 使用 EC2 + Docker

类似阿里云部署流程：

```bash
# 连接到 EC2 实例
ssh -i your_key.pem ec2-user@your_instance_ip

# 安装 Docker（Amazon Linux 2）
sudo amazon-linux-extras install docker -y
sudo systemctl start docker

# 后续步骤同阿里云
```

---

### 腾讯云部署指南

类似其他云平台：

#### 1. 创建 CVM 实例

```bash
# 登录 CVM
ssh -i your_key root@your_cvm_ip

# 安装 Docker
curl -fsSL https://get.docker.com -o get-docker.sh
sh get-docker.sh
```

#### 2. 部署应用

```bash
# 克隆项目
git clone <repository_url>
cd calendar-recorder

# 启动
docker-compose up -d
```

---

## 容器化最佳实践

### 1. 优化 Dockerfile

```dockerfile
# 使用多阶段构建减小镜像大小
FROM node:18 AS builder
WORKDIR /build
COPY package*.json ./
RUN npm install

FROM node:18-alpine
WORKDIR /app
COPY --from=builder /build/node_modules ./node_modules
COPY . .
EXPOSE 3000
CMD ["node", "server.js"]
```

### 2. 安全最佳实践

```yaml
# docker-compose.yml
services:
  app:
    build: .
    # 不以 root 用户运行
    user: "1000:1000"
    # 只读文件系统
    read_only: true
    # 不允许权限提升
    cap_drop:
      - ALL
    # 限制内存和 CPU
    deploy:
      resources:
        limits:
          cpus: '1'
          memory: 512M
        reservations:
          cpus: '0.5'
          memory: 256M
```

### 3. 日志收集

```bash
# 查看容器日志
docker logs -f container_name

# 使用日志驱动
docker run --log-driver json-file --log-opt max-size=10m ...
```

### 4. 监控和告警

使用开源工具：
- **Prometheus** - 指标收集
- **Grafana** - 图表展示
- **AlertManager** - 告警系统

---

## 常见问题

### Q: 容器内如何访问主机数据库？

**答**:
```bash
docker run --network host ...
# 或在 docker-compose.yml 中指定网络
services:
  app:
    network_mode: "host"
```

### Q: 如何保持数据持久化？

**答**: 使用 volumes
```yaml
volumes:
  - mysql_data:/var/lib/mysql
  - ./logs:/app/logs
```

### Q: 如何更新应用？

**答**:
```bash
# 重新构建镜像
docker build -t calendar-recorder:2.0 .

# 更新 docker-compose.yml 中的镜像版本
# 然后��启服务
docker-compose up -d
```

### Q: 如何建立容器间通信？

**答**: Docker Compose 自动为服务创建网络，使用服务名作为主机名即可连接。

---

## 性能优化

### 1. 数据库连接池

在 server.js 中调整：
```javascript
const pool = mysql.createPool({
  connectionLimit: 50,  // 增加连接数
  waitForConnections: true,
  queueLimit: 0
});
```

### 2. 容器资源限制

```yaml
deploy:
  resources:
    limits:
      cpus: '2'
      memory: 1G
```

### 3. 缓存策略

```javascript
app.use((req, res, next) => {
  res.setHeader('Cache-Control', 'public, max-age=3600');
  next();
});
```

---

## 自动化部署 (CI/CD)

### GitHub Actions 示例

```yaml
# .github/workflows/deploy.yml
name: Deploy to Cloud

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - name: Build image
        run: docker build -t calendar-recorder:latest .
      - name: Push to registry
        run: docker push your-registry/calendar-recorder:latest
      - name: Deploy to cloud
        run: |
          ssh -i your_key root@your_server
          cd calendar-recorder
          docker-compose pull
          docker-compose up -d
```

---

## 监控检查清单

- [ ] 容器是否正常运行
- [ ] MySQL 数据库是否可访问
- [ ] 应用是否响应请求
- [ ] 磁盘空间是否充足
- [ ] 数据库是否定期备份
- [ ] 日志是否正常输出
- [ ] API 响应时间是否正常

---

**最后更新**: 2024-05-23

