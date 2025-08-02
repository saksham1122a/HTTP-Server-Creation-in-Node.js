const http = require('http');  // pre-installed in node.js as packages

// Here we've to study about the create server thing
const server = http.createServer((req, res) => {
    res.end("Hello World");   // .end() is used to finish the response and send any data (here, "Hello World") to the client.
})

server.listen(3000); // this line means server is running on port 3000
