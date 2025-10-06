const express=require("express")
const router=express.Router()
const {handleGenerateNewShortURL,handleUpdateAndGetUrl,handleGetAnalytics}=require("../controllers/url")

router
.post('/',handleGenerateNewShortURL)
.get('/:shortId',handleUpdateAndGetUrl)
.get('/analytics/:shortId',handleGetAnalytics)


module.exports=router