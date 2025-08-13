const express = require('express')
const router = express.Router()
const UserModel = require('../models/user.model')
const userController = require('../controllers/user.controllers')
const movieController = require('../controllers/movie.controller')
const musicController = require('../controllers/music.controller')
const gameController = require('../controllers/game.controller')
const seriesController = require('../controllers/series.controller')
const bookController = require('../controllers/book.controller')

//POST
router.post('/users',userController.UserCreateController )
router.post('/movie',movieController.movieController)
router.post('/music',musicController.musicController)
router.post('/game',gameController.gameController)
router.post('/series',seriesController.seriesController)
router.post('/book',bookController.bookController)

//GET
router.get('/showUser/:id',userController.showUserController)
router.get('/showUser',userController.showUserController)
//PUT
router.put('/updateUser',userController.updateUserController)
router.put('/updateUser/:id',userController.updateUserController)

//DELETE
router.delete('/deleteUser',userController.deleteUserController)
router.delete('/deleteUser/:id',userController.deleteUserController)

module.exports = router