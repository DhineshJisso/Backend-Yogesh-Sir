const http=require('http')
const server=http.createServer((req,res)=>{
//console.log("req",req)
res.writeHead(200,{"content-type":"text/html"})
//process.exit() // stop the eventloop
if(req.url==='/home' && req.method==='GET'){
   res.write("<h2>HOME PAGE</h2>")
}
res.end() //stop the request and send the response
})
server.listen(3000) //start the server by port