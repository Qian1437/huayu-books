const express = require('express');
const fs = require('fs');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = 4000;

app.use(cors());
app.use(express.json());

const USERS_FILE = './users.json';
const PRODUCTS_FILE = './data/products.json';
const MESSAGES_FILE = './data/messages.json'; // ✅ 新增：联系表单保存文件

// ---------- 工具函数 ----------
function ensureFile(filePath, initial = '[]') {
  if (!fs.existsSync(filePath)) {
    // 确保父级目录存在
    const dir = path.dirname(filePath);
    if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
    fs.writeFileSync(filePath, initial);
  }
}

// read users from file
function readUsers() {
  ensureFile(USERS_FILE, '[]');
  return JSON.parse(fs.readFileSync(USERS_FILE, 'utf-8'));
}

// write users to file
function writeUsers(users) {
  fs.writeFileSync(USERS_FILE, JSON.stringify(users, null, 2));
}

// ---------- Products ----------

// ✅ get products list
app.get('/api/products', (req, res) => {
  try {
    ensureFile(PRODUCTS_FILE, '[]');
    const data = fs.readFileSync(PRODUCTS_FILE, 'utf-8');
    const products = JSON.parse(data);
    res.json(products);
  } catch (err) {
    res.status(500).json({ message: 'Failed to load products' });
  }
});

// ✅ add product（maxId + 1）
app.post('/api/products', (req, res) => {
  const { title, author, category, price, cover } = req.body;

  if (!title || !author || !category || price === undefined || !cover) {
    return res.status(400).json({ message: 'Missing required fields' });
  }

  try {
    ensureFile(PRODUCTS_FILE, '[]');
    const products = JSON.parse(fs.readFileSync(PRODUCTS_FILE, 'utf-8'));

    const maxId = products.length > 0 ? Math.max(...products.map(p => p.id)) : 0;
    const newProduct = {
      id: maxId + 1,
      title,
      author,
      category,
      price,
      cover
    };

    products.push(newProduct);
    fs.writeFileSync(PRODUCTS_FILE, JSON.stringify(products, null, 2));
    res.status(201).json({ message: 'Product added', product: newProduct });
  } catch (err) {
    res.status(500).json({ message: 'Failed to save product' });
  }
});

// ---------- Auth ----------

// register interface
app.post('/api/register', (req, res) => {
  const { email, password } = req.body;
  const users = readUsers();
  const existing = users.find(u => u.email === email);
  if (existing) return res.status(400).json({ message: 'Email already exists' });
  users.push({ email, password });
  writeUsers(users);
  res.status(201).json({ message: 'User registered' });
});

// login interface
app.post('/api/login', (req, res) => {
  const { email, password } = req.body;
  const users = readUsers();
  const user = users.find(u => u.email === email && u.password === password);
  if (!user) return res.status(401).json({ message: 'Invalid credentials' });
  res.json({ message: 'Login successful', email: user.email });
});

// ---------- Contact (NEW) ----------

// ✅ 接收联系表单并保存到 data/messages.json
app.post('/api/contact', (req, res) => {
  const { name, email, message } = req.body || {};
  if (!name || !email || !message) {
    return res.status(400).json({ message: 'Missing required fields' });
  }

  try {
    ensureFile(MESSAGES_FILE, '[]');
    const list = JSON.parse(fs.readFileSync(MESSAGES_FILE, 'utf-8'));

    const entry = {
      id: Date.now(),
      name,
      email,
      message,
      createdAt: new Date().toISOString()
    };

    list.push(entry);
    fs.writeFileSync(MESSAGES_FILE, JSON.stringify(list, null, 2));
    res.status(201).json({ message: 'Received', entry });
  } catch (err) {
    res.status(500).json({ message: 'Failed to save message' });
  }
});

// （可选）管理查看：仅本地调试使用，生产请加鉴权
app.get('/api/contact', (req, res) => {
  try {
    ensureFile(MESSAGES_FILE, '[]');
    const list = JSON.parse(fs.readFileSync(MESSAGES_FILE, 'utf-8'));
    res.json(list);
  } catch (err) {
    res.status(500).json({ message: 'Failed to read messages' });
  }
});

app.listen(PORT, () => {
  console.log(`Auth server running on http://localhost:${PORT}`);
});
