
import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import { mongoDB } from './src/config/db.js'



const app = express()
const PORT = 5000
dotenv.config()



app.use(express.json())
app.use(cors())

mongoDB()


app.listen(PORT, ()=> {
    console.log( `Server is running on port ${PORT}`)
})