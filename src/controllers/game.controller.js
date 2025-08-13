const gameModel = require('../models/game.model')

const gameController = async (req,res) => {
    const gameData = req.body
    const storeddata = new gameModel(gameData)
    await storeddata.save()
    res.status(201).send("Game Data Stored")
}

module.exports = {
    gameController
}