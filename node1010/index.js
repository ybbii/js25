const express = require('express');
const mysql = require('mysql2');
const bodyParser = require('body-parser');

const app = express();
const port = 3000;

const conn = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: '1234',
  database: 'du1010',
  port: 3305,
});

conn.connect((err) => {
  if (err) throw err;
  console.log('MySQL Connected');
});

// 미들웨어
app.use(bodyParser.urlencoded({ extended: false }));
app.set('view engine', 'ejs');

// 📄 글 목록 보기
app.get('/', (req, res) => {
  conn.query('SELECT * FROM posts', (err, results) => {
    if (err) throw err;
    res.render('index', { posts: results });
  });
});

// ✏️ 글쓰기 폼
app.get('/write', (req, res) => {
  res.render('write');
});

// ✅ 글 등록 처리
app.post('/write', (req, res) => {
  const { title, writer, content } = req.body;
  conn.query(
    'INSERT INTO posts (title, writer, content) VALUES (?, ?, ?)',
    [title, writer, content],
    (err) => {
      if (err) throw err;
      res.redirect('/');
    }
  );
});

// ✏️ 글 수정 폼
app.get('/edit/:id', (req, res) => {
  const id = req.params.id;
  conn.query('SELECT * FROM posts WHERE id = ?', [id], (err, results) => {
    if (err) throw err;
    res.render('edit', { post: results[0] });
  });
});

// ✅ 글 수정 처리
app.post('/edit/:id', (req, res) => {
  const id = req.params.id;
  const { title, writer, content } = req.body;
  conn.query(
    'UPDATE posts SET title=?, writer=?, content=? WHERE id=?',
    [title, writer, content, id],
    (err) => {
      if (err) throw err;
      res.redirect('/');
    }
  );
});

// ❌ 글 삭제
app.post('/delete/:id', (req, res) => {
  const id = req.params.id;
  conn.query('DELETE FROM posts WHERE id=?', [id], (err) => {
    if (err) throw err;
    res.redirect('/');
  });
});

app.listen(port, () => {
  console.log(`서버 실행 중: http://localhost:${port}`);
});

app.listen(port, () => {
  console.log(`서버 실행중: http://localhost:${port}`);
});
