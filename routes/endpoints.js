const express = require("express");
const multer = require("multer");
const { uploadDP, uploadResume, uploadReport } = require("../server");
const fileRouter = express.Router();

fileRouter.post("/uploadDP", (req, res) => {
    uploadDP.single('image')(req,res,(err)=>{
        if(err instanceof multer.MulterError && err.code==="LIMIT_FILE_SIZE"){
            // A Multer error occurred when uploading.
            return res.status(400).json({error: "File too large"});
        }else if (err){
             // An unknown error occurred when uploading.
            // console.log(err);
            return res.status(400).json({error: "Please upload a image file for display picture"});
        }
        // Everything went fine.
        return res.sendStatus(200);
    })
})

fileRouter.post("/uploadResume", (req, res) => {
    uploadResume.single('resume')(req,res,(err)=>{
        if(err instanceof multer.MulterError && err.code==="LIMIT_FILE_SIZE"){
            return res.status(400).json({error:"File too large"});
        }else if(err){
            return res.status(400).json({error: "Please upload a pdf file for resume"})
        }
        return res.sendStatus(200);
    })
})

fileRouter.post("/uploadReport", (req, res) => {
    uploadReport.single('report')(req,res,(err)=>{
        if(err instanceof multer.MulterError && err.code==="LIMIT_FILE_SIZE"){
            return res.status(400).json({error:"File too large"});
        }else if(err){
            return res.status(400).json({error: "Please upload a word document file for report"})
        }
        return res.sendStatus(200);
    })

})

module.exports = fileRouter;