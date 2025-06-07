const Admin = require('../Models/Admin')

const createAdmin  = async (req,res)=>{
    try {
        const body = req.body
        const result = await Admin.insertOne(body)
        
        res.status(201).json({
        success:true,
        data:result
        })
    } 
    catch (error) {
        console.log(error)
        res.status(500).json({
        success:false,
        message:"Something went wrong with server"
        })
    }
}

const getAdmins  = async (req,res)=>{
    try {
        const result = await Admin.find({}).sort({ createdAt: -1 })
        
        res.status(200).json({
        success:true,
        data:result
        })
    } 
    catch (error) {
        console.log(error)
        res.status(500).json({
        success:false,
        message:"Something went wrong with server"
        })
    }
}

const getAdmin = async (req,res)=>{
    try {
        const id = req.params.id
        const result = await Admin.findById(id)
        
        if(!result)
        {
         return res.status(404).json({
            success:false,
            message:"Not found"
         }) 
        }

        res.status(200).json({
        success:true,
        data:result
        })
    } 
    catch (error) {
        console.log(error)
        res.status(500).json({
        success:false,
        message:"Something went wrong with server"
        })
    }
}

const updateAdmin  = async (req,res)=>{

    try {
        const body = req.body
        const result = await Admin.findByIdAndUpdate(body.id,{name:body.name,phone:body.phone})

        if(!result)
        {
         return res.status(404).json({
            success:false,
            message:"Not found"
         }) 
        }
        
        res.status(201).json({
        success:true,
        message:"Status Updated"
        })
    } 
    catch (error) {
        console.log(error)
        res.status(500).json({
        success:false,
        message:"Something went wrong with server"
        })
    }
}

const changePassword  = async (req,res)=>{

    try {
        const body = req.body

        const user = await Admin.findById(body.id)

        if(!user)
        {
         return res.status(404).json({
            success:false,
            message:"User Not found"
         }) 
        }

        if(user.password !== body.Cpassword)
        {
         return res.status(404).json({
            success:false,
            message:"Invalid Current Password."
         }) 
        }


        const result = await Admin.findByIdAndUpdate(body.id,{password:body.Npassword})
        
        res.status(201).json({
        success:true,
        message:"Password Updated"
        })
    } 
    catch (error) {
        console.log(error)
        res.status(500).json({
        success:false,
        message:"Something went wrong with server"
        })
    }
}

module.exports = {createAdmin,getAdmins,getAdmin,updateAdmin,changePassword}