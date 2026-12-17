export const routes = {
    'GET /': (req, res_) => {
        res_.end('Home Page');
    },
    'GET /about': (req, res) => {
        res.end('About Page');
    },
    'GET /users': (req, res) => {
        res.end('Users Page');
    }
};
