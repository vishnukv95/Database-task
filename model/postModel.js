import mongoose from "mongoose";

const schema = new mongoose.Schema({
    title:String,
    content:String
})


const postModel = mongoose.model("data",schema)


export default postModel