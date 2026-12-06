
const http = require('http');

const server = http.createServer((req, res) => {
    if (req.url === '/') {
        res.writeHead(200, { 'Content-Type': 'text/plain' });
        res.end('Name: Dan Justin C. Ferrer\nSection: IV-BSIT-B');
    } 
    else if (req.url === '/about') {
        res.writeHead(200, { 'Content-Type': 'text/plain' });
        res.end('I am a 4th year BSIT student at Pangasinan State University.');
    } 
    else if (req.url === '/contact') {
        res.writeHead(200, { 'Content-Type': 'text/plain' });
        res.end('Contact: danjustinferrer@gmail.com');
    } 
    else {
        res.writeHead(404, { 'Content-Type': 'text/plain' });
        res.end('Page not found');
    }
});

server.listen(8000, () => {
    console.log('Server is running at http://localhost:8000');
});
