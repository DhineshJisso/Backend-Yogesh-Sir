const mongoose = require('mongoose')
const bookSchema = new mongoose.Schema({
    Book : {
        type:String
    },
    Author : {
        type:String
    }
})
const bookModel = mongoose.model("Book",bookSchema)
module.exports = bookModel