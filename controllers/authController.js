const users = require('../models/userModel')
const validator = require('validator')
const jwt = require('jsonwebtoken')
const bcrypt = require('bcrypt')


exports.registerController = async (req,res)=>{
    console.log("Inside registation controller");
    const {username,email,password} = req.body
    //check email 
    const existingUser = await users.findOne({email})
    if(existingUser){
         res.status(409).json('User Already Exists... please login')
    }else{
        //check password
        if (password.length < 6) {
            return res.status(400).json({
                message: "Password must be at least 6 characters"
            });
        } 
        //check mail
        if (!validator.isEmail(email)) {
            return res.status(400).json({
                message: "Invalid email format"
            });
        }
        let encryptPassWord = await bcrypt.hash(password,10)
        const newUser = await users.create({
            username,email,password: encryptPassWord
        })
        res.status(201).json({
            "success":true,
            "messsage":"user Created successfully",
            "data":{username,email}

        })

    }
    
}

exports.loginController = async (req,res)=>{
    console.log("Inside logincontroller");

    const {email,password} = req.body
    const existingUser = await users.findOne({email})
    if(existingUser){
        //if present check password
        const isPasswordmatch = await bcrypt.compare(password,existingUser.password)
        if(isPasswordmatch){
            const token = jwt.sign({email},process.env.JWTSECRET)
            res.status(201).json({user:existingUser,token})
        }else{
            res.status(409).json("Invalid Email or Password")
        }
    }else{
        //if not present
        res.status(404).json("User not found!!")

    }
    
}
    

exports.getallUserController = async (req,res)=>{
    console.log("Inside getAllUserController");
     const getallUsers = await users.find()
     res.status(200).json({
         "success":true,
        "messsage":"All users successfully",
        "data":{getallUsers}

     })
}
exports.getSingleUserController = async (req,res)=>{
    console.log("Inside getAllUserController");
    const {id} =req.params
     const getUser = await users.findById({_id:id})
     res.status(200).json({
         "success":true,
        "messsage":"get user successfully",
        "data":{getUser}

     })
}

exports.updateUserController = async (req,res)=>{
    console.log("Inside getAllUserController");
    const {id} = req.params
    const email =req.payload
    const {name,password,role} = req.body 
    const encryptedPassword = await bcrypt.hash(password,10)
    const updateUser = await users.findByIdAndUpdate({_id:id},{name,email,password:encryptedPassword,role},{new:true})
    res.status(200).json({
        "success":true,
        "messsage":"edited  successfully",
        "data":{updateUser}
    })

}

exports.deleteUserController =async (req,res)=>{
     console.log("Inside deleteUserController");
     const {id} = req.params
     const removeUser = await users.findByIdAndDelete({_id:id})
      res.status(200).json({
        success:true,
        message:"User Deleted Successfully",
        data:removeUser
    })
    
}