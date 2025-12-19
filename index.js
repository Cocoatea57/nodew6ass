const express = require('express')
const mongoose = require('mongoose')

const app = express()
app.use(express.json())

mongoose.connect('mongodb://127.0.0.1:27017/users').then(()=>{
    console.log('database connected successfully')
})

const userShema = new mongoose.Schema([{
    name:{type:String, required:true},
    email:{type:String, required:true},
    phone:{type:String, required:true}
}])

const User = mongoose.model('users', userShema)

app.post('/users', async (req,res) =>{
    try {
        const {name,email,phone} = req.body
        const existEmail = await User.findOne({email:email})
        if(existEmail){
            console.log(`${email} already registered`)
        }
        const newUser = await User.create({name,email, phone})
        res.status(200).json({message:'user created successfully', newUser})
    } catch (error) {
        console.log(error.message)
    }
})

app.get('/users', async (req,res) => {
   try {
    const fetchUsers = await User.find()
    res.status(200).json({message:"users", fetchUsers})
   } catch (error) {
    console.log(error.message)
   }
} )

app.put('/users/:id', async (req,res)=>{
    try {
        const findUser = await User.findByIdAndUpdate(req.params.id,
           req.body,
           {new:true, runValidators:true}
        )
        if(!findUser){
            res.status(404).json({message:'no user found'})
        }
        res.status(200).json({message:'user updated successfully ', findUser})
    } catch (error) {
        console.log(error.message)
    }
})

app.delete('/users/:id', async (req,res) =>{
    try {
        const delUser = User.findByIdAndDelete(req.params.id)
        if(!delUser){
            res.status(404).json({message: "cannot delete"})
        }
        res.status(200).json({message:'user deletion success'})
    } catch (error) {
        res.status(501).json({message:error.message})
    }
})

app.listen(5003, ()=>{
    console.log('server running smoothly')
})