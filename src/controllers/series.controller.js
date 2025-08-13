const seriesModel = require('../models/series.model')

const seriesController = async (req,res) => {
    const seriesData = req.body
    const storeddata = new seriesModel(seriesData)
    await storeddata.save()
    res.status(201).send("Series Data Stored")
}

module.exports = {
    seriesController
}