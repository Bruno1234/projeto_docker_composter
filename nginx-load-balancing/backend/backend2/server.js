const http = require('http');
const os = require('os');
const port = 8080;
const server = http.createServer((req, res) => {
  res.writeHead(200, {'Content-Type': 'text/plain'});
  res.end(`Hello from Backend Server on ${os.hostname()} (Port ${port})!\n`);
});
server.listen(port, () => console.log(`Server running at http://localhost:${port}/`));
