import mongoose from "mongoose"


export const mongoDB = async()=>{

    try {
        const connect = await mongoose.connect(process.env.DB_URI)
        console.log('mongodb is connected')
    } catch (error) {
        console.log('mongodb is not connected' , error.message)
        
    }

    

}