const Message = require('../Models/Message')

const createMessage  = async (req,res)=>{
    try {
        const body = req.body
        const result = await Message.insertOne(body)
        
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

const getMessages  = async (req,res)=>{
    try {
        const result = await Message.find({}).sort({ createdAt: -1 })
        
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

const getMessage  = async (req,res)=>{
    try {
        const id = req.params.id
        const result = await Message.findById(id)
        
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


const updateStatus  = async (req,res)=>{

    try {
        const body = req.body
        const result = await Message.findByIdAndUpdate(body.id,{status:body.status})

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

const deleteMessage = async (req,res)=>{
    try {
        const id = req.params.id
        const result = await Message.deleteOne({_id:id})
        
        if(!result)
        {
         return res.status(404).json({
            success:false,
            message:"Not found"
         }) 
        }

        res.status(200).json({
        success:true,
        message:"Message deleted"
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
module.exports = {createMessage,getMessages,getMessage,updateStatus,deleteMessage}