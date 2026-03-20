import http from 'http';

const httpServer = http.createServer((_req, res) => {
	res.statusCode = 200;
	res.setHeader('Content-Type', 'text/plain');
	res.end('Hello World');
});
const port = process.env.PORT ?? 8080;
httpServer.listen(port, () => {
	console.log(`Server running at http://localhost:${port}/`);
});
 