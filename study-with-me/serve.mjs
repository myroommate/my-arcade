// 이 폴더를 http://localhost 로 열어 주는 아주 작은 서버 (설치할 것 없음)
// YouTube는 파일(file://)로 연 페이지 안에서의 재생을 막기 때문에 필요합니다.
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { exec } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const root = path.dirname(fileURLToPath(import.meta.url));
const TYPES = {
  '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.mjs': 'text/javascript',
  '.css': 'text/css', '.png': 'image/png', '.jpg': 'image/jpeg', '.json': 'application/json',
};

const server = http.createServer((req, res) => {
  let p = decodeURIComponent(new URL(req.url, 'http://localhost').pathname);
  if (p.endsWith('/')) p += 'index.html';
  const file = path.join(root, p);
  if (!file.startsWith(root)) { res.writeHead(403); return res.end(); }
  fs.readFile(file, (err, data) => {
    if (err) { res.writeHead(404); return res.end('Not found'); }
    res.writeHead(200, { 'Content-Type': TYPES[path.extname(file)] || 'application/octet-stream' });
    res.end(data);
  });
});

function listen(port) {
  server.once('error', e => (e.code === 'EADDRINUSE' ? listen(port + 1) : console.error(e)));
  server.listen(port, '127.0.0.1', () => {
    const url = `http://localhost:${port}/`;
    console.log(`NEON STUDY 실행 중: ${url}`);
    console.log('이 창을 닫으면 서버가 꺼집니다.');
    exec(`start "" "${url}"`);
  });
}
listen(5173);
