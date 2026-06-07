const http = require('http');

const PORT = process.env.PORT || 5000;

const server = http.createServer((req, res) => {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({
        status: 'OK',
        message: 'Dockerized Web App API is running',
        timestamp: new Date().toISOString(),
        version: '1.0.0'
    }));
});

server.listen(PORT, () => {
    console.log(`API server running on port ${PORT}`);
});
