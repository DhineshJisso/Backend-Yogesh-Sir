const mongoose = require('mongoose')
const server = require('./app')
require('dotenv').config()


const MONGODB_URI = process.env.MONGODB_URI
const port = process.env.PORT
console.log("MONGO", MONGODB_URI)


mongoose.connect(MONGODB_URI).then(() => {
    server.listen(port, () =>{
        console.log(`Server is running on port ${port}`)
    })
    console.log("MONGO DB CONNECTED")
}).catch((err) => {
    console.log("MONGO DB CONNECTION ERROR", err)
})