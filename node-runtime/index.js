'use strict';
Object.defineProperty(exports, "__esModule", { value: true });
var express = require('express');
var path = require('path');
var fs = require('fs');
var app = express();
var pageTitlesAndDescriptions = {
    '/': { title: 'Sign In', description: 'This is the sign in page.' },
    '/signup': { title: 'Sign Up', description: 'This is the sign up page.' },
    '/home': { title: 'Home', description: 'This is the home page.' }
};
// This code makes sure that any request that does not matches a static file
// in the build folder, will just serve index.html. Client side routing is
// going to make sure that the correct content will be loaded.
app.use(function (req, res, next) {
    if (/(.ico|.js|.css|.jpg|.png|.map)$/i.test(req.path)) {
        next();
    }
    else {
        var filePath = path.resolve(__dirname, '..', 'react-app', 'dist', 'index.html');
        fs.readFile(filePath, 'utf8', function (err, data) {
            var _a, _b;
            var title = ((_a = pageTitlesAndDescriptions[req.path]) === null || _a === void 0 ? void 0 : _a.title) || 'Page not found';
            var description = ((_b = pageTitlesAndDescriptions[req.path]) === null || _b === void 0 ? void 0 : _b.description) || 'This is the page not found page.';
            data = data.replace(/\$OG_TITLE/g, title);
            data = data.replace(/\$OG_DESCRIPTION/g, description);
            res.header('Cache-Control', 'private, no-cache, no-store, must-revalidate');
            res.header('Expires', '-1');
            res.header('Pragma', 'no-cache');
            res.send(data);
        });
    }
});
app.use(express.static(path.join(__dirname, '..', 'react-app', 'dist')));
// Start the server
var PORT = process.env.PORT || 8080;
var server = app.listen(PORT, function () {
    console.log("App listening on port ".concat(PORT));
    console.log('Press Ctrl+C to quit.');
});
if (module.hot) {
    module.hot.accept();
    module.hot.dispose(function () { return server.close(); });
}
