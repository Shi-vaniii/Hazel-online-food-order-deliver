const express = require('express');
const Food = require('../Models/Food');
const router = express.Router();
const fs = require('fs');
const multer = require('multer');

//image Storage engine
const storage = multer.diskStorage({
    destination:"Uploads",
    filename:(req,file,cb)=>{
        return cb(null,`${Date.now()}${file.originalname}`)
    }
});

const upload = multer({storage:storage})

router.post("/add", upload.single("image"), async(req, res) => {
    let image_filename = `${req.file.filename}`;

    const food = new Food({
        name:req.body.name,
        description:req.body.description,
        price:req.body.price,
        category:req.body.category,
        image:image_filename
    })
    try{
        await food.save();
        res.json({success:true,message:"Food Added"})
    } catch(err){
        console.log(err);
        res.json({success:false,message:"Error"});
    }
})

//all food list
router.get("/add", async(req, res) => {
    try {
        const food = await Food.find({});
        res.json({success:true,data:food})
    } catch(err){
        console.log(err);
        res.json({success:false,message:"Error"});
    }
})

//remove food
router.post("/add/:id", async(req, res) => {
    try {
        const food = await Food.findById(req.params.id)
        fs.unlink(`Uploads/${food.image}`,()=>{})

        await Food.findByIdAndDelete(req.params.id,req.body,{new:true})
        res.json({success:true,message:"food removed"})
    } catch(err){
        console.log(err);
        res.json({success:false,message:"Error"});
    }
})

module.exports = router;

