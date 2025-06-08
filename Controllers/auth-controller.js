const Admin = require('../Models/Admin')

const login  = async (req,res)=>{
    try {
        const body = req.body
        const result = await Admin.findOne({email:body.email})
        
        if(!result)
        {
         return res.status(404).json({
            success:false,
            message:"User Not found"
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

module.exports = {login}
