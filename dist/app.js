import http, { IncomingMessage, ServerResponse } from 'node:http';
import { Router } from './middleware/router.js';
import { routes } from './routes.js';
// Creates the HTTP server.
// Receives incoming requests.
// Executes middleware in order.
// Handles requests that no middleware handles.
const PORT = 3000;
//registering middlewares
const middlewares = [
    Router(routes)
];
//create server
const server = http.createServer((req, res) => {
    let index = 0; // to track which middleware I'm in and which should be next
    function next() {
        const middleware = middlewares[index++];
        if (!middleware) {
            res.writeHead(404);
            res.end('Not Found');
            return;
        }
        middleware(req, res, next);
    }
    next();
    //--------------------------OLD CODE -------------------------------
    // const url = new URL(req.url ?? '/', `http:req[Headers]`)
    // const pathname = url.pathname;
    // res.setHeader('Content-Type', "text/plain")
    // if (req.method == 'GET' && pathname === 'Project') {
    //     res.statusCode = 200
    //     res.end("Hello, I'm from projects end point")
    // }
});
server.listen(PORT, () => {
    console.log("Now listening on Port ", PORT);
});
