//"Which handler should process this request?"
export function Router(routes) {
    return (req, res, next) => {
        const url = new URL(req.url ?? '/', `http:req[Headers]`);
        const key = `${req.method} ${url.pathname}`; // method + path
        const handler = routes[key]; //search for a handler
        if (handler) {
            handler(req, res);
            return;
        }
        next();
    };
}
