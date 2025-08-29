// server.js
const jsonServer = require('json-server');
const cors = require('cors');

const server = jsonServer.create();
const router = jsonServer.router('db.json'); // ข้อมูลจำลอง
const middlewares = jsonServer.defaults();

server.use(middlewares);
server.use(cors());
server.use(jsonServer.bodyParser);

// mock login
server.post('/login', (req, res) => {
  const { username, password } = req.body || {};
  if (username === 'test' && password === '1234') {
    return res.json({ token: 'demo-token', user: { id: 1, username: 'test' } });
  }
  return res.status(401).json({ message: 'invalid credentials' });
});

server.use(router);
server.listen(3001, () => {
  console.log('JSON Server is running on http://localhost:3001');
});
