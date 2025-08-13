const express = require('express');
const app = express();

const mongoose = require('mongoose');
const PORT = 4000
const database = 'Database'
const MONGODB_URI = `mongodb+srv://Sandydhinesh:Dhinesh%400612@database.0uuiexx.mongodb.net/${database}`;
mongoose.connect(MONGODB_URI).then(() => {
    console.log('MONGO DB CONNECTED');
}).catch((err) => {
    console.log('MONGO DB CONNECTION ERROR', err);
});
    const userSchema = new mongoose.Schema({
        name:{
            type:String
        },
        email:{
            type:String
        },
    });

const userModel = mongoose.model('User', userSchema);    
app.use(express.json());
app.post('/user', async (req, res) => {
    const userData = req.body;
    const StoreData = new userModel(userData);
    await StoreData.save();
    res.status(201).send("user data stored")
})

//Schema1
const movieSchema = new mongoose.Schema({
    Movie: {
        type: String
    },
    Language: {
        type: String
    }
});
const movieModel = mongoose.model('Movie', movieSchema);
app.post('/movie', async (req, res) => {
    const movieData = req.body;
    const storeddata = new movieModel(movieData)
    await storeddata.save()
    res.status(201).send("movie data stored")
})

//Schema2
const bookSchema = new mongoose.Schema({
    Book : {
        type: String
    },
    Author : {
        type: String
    }
})

const bookmodel = mongoose.model('Book', bookSchema)
app.post('/book', async (req, res) => {
    const bookData = req.body
    const storedbookdata = new bookmodel(bookData)
    await storedbookdata.save()
    res.status(201).send("Book Data Stored")
})

//Schema3
const musicSchema = new mongoose.Schema({
    Music : {
        type: String
    },
    Singer : {
        type: String
    }
})
const musicModel = mongoose.model('Music', musicSchema)
app.post('/music', async (req, res) => {
    const musicData = req.body
    const storedmusicdata = new musicModel(musicData)
    await storedmusicdata.save()
    res.status(201).send("Music Data Stored")
})

//Schema4
const gameSchema = new mongoose.Schema({
    Game : {
        type: String
    },
    Developer: {
        type: String
    }
})
const gameModel = mongoose.model('Game', gameSchema)
app.post('/game', async (req, res) => {
    const gameData = req.body
    const storedgamedata = new gameModel(gameData)
    await storedgamedata.save()
    res.status(201).send("Game Data Stored")
})

//Schema5
const seriesSchema = new mongoose.Schema({
    Series: {
        type: String
    },
    Director: {
        type: String
    }
})

const seriesModel = mongoose.model('Series', seriesSchema)
app.post('/series', async (req,res) => {
    const seriesData = req.body
    const storedseriesdata = new seriesModel(seriesData)
    await storedseriesdata.save()
    res.status(201).send("Series Data Stored")  
})
app.listen(4000,() => {
    console.log(`server is running on 4000`)
})
