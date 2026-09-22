import http from 'http';


//Create a basic server:

const server = http.createServer((req, res) => {
    console.log("Hello world")
    const order ={
        orderId: 12341,
        des:"Delhi",
        source:"GZB",
        username:"mohak"
    }
    const data = fs.readFileSync("index.html");
    console.log('${data}');
    res.statusCode = 200
    res.setHeader("Content-Type", "application/json")
    res.end(JSON.stringify(order))
    res.writeHead(200, {"Content-Type": "text/html",
         "custom-header": "Hello ECE"})
})

server.listen(8000,"127.0.0.1", () => {
    console.log("Server is running on port 3000")
})