const Payment = require('../Models/Payment')

const createPayment  = async (req,res)=>{
    try {
        const body = req.body
        const result = await Payment.insertOne(body)
        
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

const getPayments  = async (req,res)=>{
    try {
        const result = await Payment.find({}).sort({ createdAt: -1 })
        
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

module.exports = {createPayment,getPayments}
