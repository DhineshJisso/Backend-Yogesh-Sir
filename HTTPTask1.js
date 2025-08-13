//task- 26-07-2025
const http =require('http')
const server=http.createServer((req,res)=>{
    res.writeHead(200,{"content-type":"text/html"})
    if(req.url==='/' && req.method==='GET'){
        res.write("<h2>Home Page</h2>")
        res.write("<body><p>Welcome to Node JS</p></body>")
    }
    else if(req.url==='/about' && req.method==='GET'){
        res.write("<h2>About Page</h2>")
        res.write("<body><p>Node JS is a backend language. it uses V8 JavaScript engine</p></body>")
    }
     else if(req.url==='/services' && req.method==='GET'){
        res.write("<h2>Services Page</h2>")
        res.write("<body><p>it helps to provide services with Database</p></body>")
    }
    else{
        res.write("<h2>404 not found</h2>")
    }
    res.end()
})
server.listen(4003)