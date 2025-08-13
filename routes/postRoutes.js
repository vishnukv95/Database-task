import express from "express"
import { addPosts, deletePosts, getPosts, updatePost } from "../controller/postController.js"

const router = express.Router()

router.get("/getposts",getPosts)
router.post('/addposts',addPosts)
router.delete('/delposts',deletePosts)
router.patch("/:id",updatePost)

export default router