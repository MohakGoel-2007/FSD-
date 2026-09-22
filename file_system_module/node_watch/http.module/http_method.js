// import http  from 'http'
const http = require('http')
const server = http.createServer((req, res) => {
    console.log('hello world')
     res.writeHead(200, {
        "Content-Type": "text/plain"
    })
    res.end('welcome to server')

})
server.listen(2000, "127.0.0.1", () => {
    console.log("Server is running on port 2000")
})



























.addListener69