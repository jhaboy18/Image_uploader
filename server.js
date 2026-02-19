import express from 'express'

import mongoose from 'mongoose'
import multer from 'multer'
import path from 'path'




mongoose.connect('mongodb://raunak:1234@ac-u2hztlu-shard-00-00.z9xoaim.mongodb.net:27017,ac-u2hztlu-shard-00-01.z9xoaim.mongodb.net:27017,ac-u2hztlu-shard-00-02.z9xoaim.mongodb.net:27017/nodejs?ssl=true&replicaSet=atlas-ggardl-shard-0&authSource=admin&retryWrites=true&w=majority')
.then(()=>{
    console.log('Mongoose connected Successfully')
}).catch((err)=>{
    console.log(err)
})


const app=express();

import { v2 as cloudinary } from 'cloudinary';

    cloudinary.config({ 
        cloud_name: 'dwfix3h3x', 
        api_key: '275619265888163', 
        api_secret: 'OCfpYPOIHR9kc-j38ZatbQZGaaw' 
    });
//render ejs file

app.get('/',(req,res)=>{
    res.render('index.ejs',{url:null})
})

const storage = multer.diskStorage({
  destination: './public/uploads',
  filename: function (req, file, cb) {
    const uniqueSuffix = Date.now() + path.extname(file.originalname)
    cb(null, file.fieldname + '-' + uniqueSuffix)
  }
})

const upload = multer({ storage: storage })

const imageschema=new mongoose.Schema({
    filename:String,
    public_id:String,
    image_url:String

})

const File=mongoose.model('cloudinary',imageschema)

app.post('/upload', upload.single('file'), async (req, res)=> {
    const file=req.file.path;
    const cloudinaryRes=await cloudinary.uploader.upload(file,{folder:'Image_uploader'})
    //save to database
    const DB=await File.create({
        filename:file.originalname,
        public_id:cloudinaryRes.public_id,
        image_url:cloudinaryRes.secure_url,
    

    })
    res.render('index.ejs',{url:cloudinaryRes.secure_url})
    // res.json({message:"file is Uploaded successfully ",cloudinaryRes})



  
})



const port=8000;

app.listen(port,(req,res)=>console.log(`Server is running on port ${port}`))