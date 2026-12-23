// Stream large offline builds without putting base64 copies through Playwright's protocol.
const fs = require('node:fs');
const http = require('node:http');
const {once} = require('node:events');

module.exports = async function trialPage(page, file, query = 'dev=1') {
  const size = fs.statSync(file).size;
  const server = http.createServer((req, res) => {
    if (req.url.split('?')[0] !== '/') return res.writeHead(404).end();
    res.writeHead(200, {'Content-Type': 'text/html; charset=utf-8', 'Content-Length': size});
    fs.createReadStream(file).on('error', e => res.destroy(e)).pipe(res);
  });
  server.listen(0, '127.0.0.1');
  await once(server, 'listening');
  try {
    await page.goto('http://127.0.0.1:' + server.address().port + '/?' + query, {timeout:90000});
  } finally { server.close(); }
};
