require('dotenv').config();
const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const path = require('path');
const mysql = require('mysql2/promise');

const app = express();

// 中间件配置
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

// MySQL 连接池配置
const pool = mysql.createPool({
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'calendar_db',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});

// 初始化数据库
async function initDatabase() {
  try {
    const connection = await pool.getConnection();
    
    // 创建表
    await connection.query(`
      CREATE TABLE IF NOT EXISTS events (
        id INT AUTO_INCREMENT PRIMARY KEY,
        title VARCHAR(255) NOT NULL,
        description TEXT,
        date DATE NOT NULL,
        time TIME,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
      )
    `);
    
    console.log('数据库初始化成功！');
    connection.release();
  } catch (error) {
    console.error('数据库初始化失败:', error);
  }
}

// API 路由

// 获取特定日期的所有事件
app.get('/api/events/:date', async (req, res) => {
  try {
    const { date } = req.params;
    const connection = await pool.getConnection();
    
    const [events] = await connection.query(
      'SELECT * FROM events WHERE date = ? ORDER BY time',
      [date]
    );
    
    connection.release();
    res.json(events);
  } catch (error) {
    console.error('获取事件失败:', error);
    res.status(500).json({ error: '获取事件失败' });
  }
});

// 获取某个月份的所有事件
app.get('/api/events-month/:year/:month', async (req, res) => {
  try {
    const { year, month } = req.params;
    const startDate = `${year}-${String(month).padStart(2, '0')}-01`;
    const endDate = new Date(year, month, 0).toISOString().split('T')[0];
    
    const connection = await pool.getConnection();
    const [events] = await connection.query(
      'SELECT * FROM events WHERE date BETWEEN ? AND ? ORDER BY date, time',
      [startDate, endDate]
    );
    
    connection.release();
    res.json(events);
  } catch (error) {
    console.error('获取月份事件失败:', error);
    res.status(500).json({ error: '获取月份事件失败' });
  }
});

// 创建新事件
app.post('/api/events', async (req, res) => {
  try {
    const { title, description, date, time } = req.body;
    
    if (!title || !date) {
      return res.status(400).json({ error: '标题和日期是必需的' });
    }
    
    const connection = await pool.getConnection();
    const [result] = await connection.query(
      'INSERT INTO events (title, description, date, time) VALUES (?, ?, ?, ?)',
      [title, description || '', date, time || null]
    );
    
    connection.release();
    res.status(201).json({ id: result.insertId, ...req.body });
  } catch (error) {
    console.error('创建事件失败:', error);
    res.status(500).json({ error: '创建事件失败' });
  }
});

// 更新事件
app.put('/api/events/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { title, description, date, time } = req.body;
    
    const connection = await pool.getConnection();
    await connection.query(
      'UPDATE events SET title = ?, description = ?, date = ?, time = ? WHERE id = ?',
      [title, description, date, time, id]
    );
    
    connection.release();
    res.json({ id, ...req.body });
  } catch (error) {
    console.error('更新事件失败:', error);
    res.status(500).json({ error: '更新事件失败' });
  }
});

// 删除事件
app.delete('/api/events/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const connection = await pool.getConnection();
    
    await connection.query('DELETE FROM events WHERE id = ?', [id]);
    
    connection.release();
    res.json({ message: '事件删除成功' });
  } catch (error) {
    console.error('删除事件失败:', error);
    res.status(500).json({ error: '删除事件失败' });
  }
});

// 提供主页
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// 启动服务器
const PORT = process.env.PORT || 3000;

initDatabase().then(() => {
  app.listen(PORT, () => {
    console.log(`服务器运行在 http://localhost:${PORT}`);
  });
}).catch(error => {
  console.error('启动失败:', error);
  process.exit(1);
});

