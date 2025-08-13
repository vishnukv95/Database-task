import postmodel from "../model/postModel.js"

    //  Get all posts
export const getPosts = async (req,res)=>{
    try{
        // retriving all post with find methode
        const posts = await postmodel.find({})
        res.status(200).json({posts})
    }catch(error){
        console.log("Error fetching posts",error.message)
        res.status(500).json({message:"internal server error"})
    }
}
    //    For Adding Posts
export const addPosts = async (req,res)=>{
    try{
        // used save methode as told in the requirments
        const newPost = await postmodel(req.body)
        const savedPosts = await newPost.save()
        res.status(201).json({savedPosts})
    }catch(error){
        console.log("could not create post",error.message)
        res.status(500).json({message:"could not create post internal server error"})
    }
} 
        //   For Deleting posts
export const deletePosts = async (req,res)=>{
    try{
        // used req.query to get id  and used findByIdAndDelete to delete post
        const {id} = req.query
        const deletedpost = await postmodel.findByIdAndDelete(id)
        res.status(200).json({message:"post deleted",deletedpost})
    }catch(error){
        console.error("internal server error",error.message)
        res.status(500).json({message:"internal server error"})
    }
}
        //  For updating posts
export const updatePost = async (req,res)=>{
    try{
        // used req.params get id of the post and used findByIdAndUpdate to update post
         const {id} = req.params
         const {title,content} = req.body
         const updatedPost = await postmodel.findByIdAndUpdate(id,{title,content},{new:true})
         if(!updatedPost)return res.status(404).json({message:"post not found"})
         res.status(200).json({message:"post updated",updatedPost})
    }catch(error){
         console.error(error.message)
         res.status(500).json({message:"internal server errror"})
    }
}