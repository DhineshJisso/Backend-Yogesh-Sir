const mongoose = require('mongoose')
const gameSchema = new mongoose.Schema({
    Game : {
        type:String
    },
    Developer : {
        type:String
    }
})
const gameModel = mongoose.model("Game",gameSchema)
module.exports = gameModel