const usermodel=require('../models/user.model');
const jwt=require("jsonwebtoken");
const bcrypt=require('bcryptjs');

 async function resgisteruser(request,response){
    const {username,email,password,role='user'}=request.body

    const isuseralreadyregistered=await usermodel.findOne({
        $or:[
            {username},
            {email}
        ]
    })

    if(isuseralreadyregistered){
        return response.status(409).json({
            message:"User already registered"
        })
    }

    const hash=await bcrypt.hash(password,10)


    const newuser=await usermodel.create({
        username,
        email,
        password:hash,
        role
    })

    const token=jwt.sign({
        id:newuser._id,
        role:newuser.role
    },process.env.JWT)


    response.cookie("token",token)

    response.status(201).json({
        message:"User registered successfully",
        user:{
            id:newuser._id,
            username:newuser.username,
            email:newuser.email,
            role:newuser.role
        }
    })

 }


async function loginuser(request,response){
    const{username,email,password}=request.body

    const user=await usermodel.findOne({
        $or:[
            {username},
            {email}
        ]
    })

    if(!user){
        return response.status(401).json({
            message:"Invalid credentials"
        })
    }

    const ispasswordvalid= await bcrypt.compare(password,user.password);

    if(!ispasswordvalid){
        return response.status(401).json({
            message:"Invalid credentials"
        })
    }

    const token=jwt.sign({
        id:user._id,
        role:user.role
    },process.env.JWT)


    response.cookie("token",token)

    response.status(200).json({
        message:"User logged in successfully",
        user:{
            id:user._id,
            username:user.username,
            email:user.email,
            role:user.role
        }
    })
}


async function logoutuser(request,response){
    response.clearCookie("token")
    response.status(200).json({
        message:"User logged out successfully"
    })
}




 module.exports={resgisteruser,loginuser,logoutuser}