const mongoose = require('mongoose')
const seriesSchema = new mongoose.Schema({
    Series : {
        type:String
    },
    Director : {
        type:String
    }
})
const seriesModel = mongoose.model("Series",seriesSchema)
module.exports = seriesModel