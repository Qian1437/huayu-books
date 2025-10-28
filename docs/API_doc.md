
# Huayu Books API Documentation

The backend is built with **Express (Node.js)** and runs on **http://localhost:4000** by default.


## User APIs

### 1. User Registration
**POST** `/api/register`

**Request:**
```json
{
  "email": "test@test.com",
  "password": "123456"
}
```


**Response:**

```json
{
  "message": "User registered"
}
```

**Failure Cases:**

* 400 → Email already exists



**Curl Example:**

```bash
curl -X POST http://localhost:4000/api/register \
  -H "Content-Type: application/json" \
  -d '{"email":"test@test.com","password":"123456"}'
```

---

### 2. User Login

**POST** `/api/login`

**Request:**

```json
{
  "email": "test@test.com",
  "password": "123456"
}
```

**Response:**

```json
{
  "message": "Login successful",
  "email": "test@test.com"
}
```

**Failure Cases:**

* 401 → Invalid email or password

**Curl Example:**

```bash
curl -X POST http://localhost:4000/api/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@test.com","password":"123456"}'
```



## Product APIs

### 1. Get Product List

**GET** `/api/products`

**Response:**

```json
[
  {
    "id": 1,
    "title": "My First Chinese Words",
    "author": "Tian Tian Zhongwen",
    "category": "Early Learning",
    "price": 19.99,
    "cover": "book1.png"
  },
  {
    "id": 2,
    "title": "Chinese Made Easy",
    "author": "Li Xiaoqing",
    "category": "Textbook",
    "price": 29.99,
    "cover": "book2.png"
  }
]
```

**Curl Example:**

```bash
curl http://localhost:4000/api/products
```

---

### 2. Add a New Product

**POST** `/api/products`

**Request:**

```json
{
  "title": "New Book",
  "author": "Author X",
  "category": "Textbook",
  "price": 25.5,
  "cover": "book10.png"
}
```

**Response:**

```json
{
  "message": "Product added",
  "product": {
    "id": 5,
    "title": "New Book",
    "author": "Author X",
    "category": "Textbook",
    "price": 25.5,
    "cover": "book10.png"
  }
}
```

**Failure Cases:**

* 400 → Missing required fields
* 500 → File write error

**Curl Example:**

```bash
curl -X POST http://localhost:4000/api/products \
  -H "Content-Type: application/json" \
  -d '{"title":"New Book","author":"Author X","category":"Textbook","price":25.5,"cover":"book10.png"}'
```



##  Contact Form API

### 1. Submit Contact Form

**POST** `/api/contact`

**Request:**

```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "message": "I have a question..."
}
```

**Response:**

```json
{
  "message": "Contact form received"
}
```

**Failure Cases:**

* 400 → Missing required fields
* 500 → File write error

**Curl Example:**

```bash
curl -X POST http://localhost:4000/api/contact \
  -H "Content-Type: application/json" \
  -d '{"name":"John Doe","email":"john@example.com","message":"I have a question..."}'
```








