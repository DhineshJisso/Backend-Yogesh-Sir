const bookModel = require('../models/book.model')

const bookController = async (req,res) => {
    const bookData = req.body
    const storeddata = new bookModel(bookData)
    await storeddata.save()
    res.status(201).send("Book Data Stored")
}

module.exports = {
    bookController
}