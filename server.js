import express from "express"
import mongoose from "mongoose"
import dotenv from "dotenv"
import router from "./routes/postRoutes.js"

dotenv.config()

mongoose.connect(process.env.mongourl)
.then(()=>console.log("database connected"))
.catch((error)=>console.error("database connection failed",error))

const app = express()
app.use(express.json())

app.use('/posts',router)

app.listen(3000,()=>{
    console.log("server started")
})