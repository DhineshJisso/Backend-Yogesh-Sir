const UserModel = require('../models/user.model');

//POST
const UserCreateController = async (req, res) => {
    try {
    const userData =req.body
    const storedData = new UserModel(userData)
    await storedData.save()
    res.status(201).send("User Data Saved Successfully")
    }
    catch (error) {
        res.status(500).send("Internal Server Error")
    }   
}
//GET
//1st Method

// const showUserController = async(req, res) => {
//     try{
//         const showUser = await UserModel.find()
//         res.status(200).send({data:showUser})
//     } catch(error) {
//         res.status(500).send("Error When Get Users")
//     }
// }

//2nd Method
const showUserController = async(req,res) => {
    try{
        const showUser = await UserModel.findOne({email:"joseph2906@gmail.com"})
        res.status(200).send({data:showUser})
    } catch (error) {
        res.status(500).send("Error When Get Users")
    }
}

//3rd Method
// const showUserController = async(req,res) => {
//     try {
//         const id = req.params.id
//         const showUser = await UserModel.findById(id)
//         console.log("params",req.params)
//         res.status(200).send({data:showUser})
//     } catch (error) {
//         res.status(500).send("Internal Server Error")
//     }
// }

//PUT - UPDATE
//1st Model Update
// const updateUserController = async(req,res) => {
//     try {
//         const id = req.params.id
//         const updateUser = await UserModel.findByIdAndUpdate(id,{name:"DhineshJose"},{new:true})
//         res.status(200).send({data:updateUser})
//     } catch (error) {
//         res.status(500).send("Internal Server Error")
//     }
// }

//2nd Update Model
const updateUserController = async(req,res) => {
    try {
        const {name,email} = req.body
        const updateUser = await UserModel.findOneAndUpdate({email:email},{name:name},{new:true})
        res.status(200).send({data: updateUser})
    } catch (error) {
        res.status(500).send("Internal Server Error")
    }
}

//DELETE Model
//1st DELETE   
// const deleteUserController = async(req,res) => {
//     try {
//         const {email} = req.body
//         const deleteUser = await UserModel.findOneAndDelete({email:email})
//         res.status(200).send("Data Deleted")
//     } catch (error) {
//         res.status(500).send("Error When Delete Users")
//     }
// }

//2nd Model Delete
const deleteUserController = async(req,res) => {
    try {
        const id = req.params.id
        const delteUser = await UserModel.findByIdAndDelete(id)
        res.status(200).send("Data Deleted")
    } catch (error) {
        res.status(500).send("Error When Delete Users")
    }
}
module.exports = {
    UserCreateController,
    showUserController,
    updateUserController,
    deleteUserController
}