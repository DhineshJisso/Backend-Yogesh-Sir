const http= require('http')
const server=http.createServer((req,res)=>{
res.writeHead(200,{"content-type":"text/html"})
//if statement
//  if(req.url==='/mainpage' && req.method==='GET'){
//     res.write("<h2>HOME PAGE</h2>")
//     res.write("<h2>SHERRIL</h2>")
//  }
//   if(req.url==='/about' && req.method==='GET'){
//     res.write("<h2>ABOUTPAGE</h2>")
//     res.write("<h2>I AM SHERRIL</h2>")
//  }
//   if(req.url==='/contact' && req.method==='GET'){
//     res.write("<h2>CONTACT US</h2>")
//     res.write("<h2>976789876789</h2>")
//  }
//  res.end()
 //switch
 switch(req.url){
    case '/mainpage': 
    if(req.method==='GET'){
    res.write("<h2>HOME PAGE</h2>")
    res.write("<h2>SHERRIL</h2>")
 }
 break
 case '/aboutpage':
     if( req.method==='GET'){
    res.write("<h2>ABOUTPAGE</h2>")
    res.write("<h2>I AM SHERRIL</h2>")
 }
 break
 case '/contact page':
    if(req.method==='GET'){
        res.write("<h2>CONTACT</h2>")
    }
    break
default :
if(req.method==='GET'){
    res.write('<h2>404 found</h2>')
 }}
 res.end()
})
server.listen(4001)