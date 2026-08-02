const express = require('express')
const User = require('../Models/User')
const router = express.Router()
const jwt = require('jsonwebtoken');

const middleware = async (req, res, next) =>{
    const {token} = req.headers;
    if(!token){
        return res.json({success: false, message: 'Not Authorized Login Again'})
    }
    try {
        const token_decode = jwt.verify(token,process.env.JWT_SECRET)
        req.body.userId = token_decode.id;
        next();
    } catch (error) {
        console.log(error);
        res.json({success: false, message:"Error"})
    }
}


//add to cart
router.post('/cart/add', middleware, async (req, res) => {
    try {
        const userData = await User.findById(req.body.userId);
        const cartData = await userData.cartData;
        console.log(cartData[req.body.itemId]);
        if(!cartData[req.body.itemId]){
            cartData[req.body.itemId] = 1;
        }
        else {
            cartData[req.body.itemId] += 1;
        }
        await User.findByIdAndUpdate(req.body.userId,{cartData})
        res.json({success: true, message: "Added To Cart"})
    
    } catch (error) {
        console.log(error)
        res.json({success: false, message: "Error"});
    }
})

//remove from cart
router.post('/cart/remove', middleware, async (req, res) => {
    try {
        const userData = await User.findById(req.body.userId);
        const cartData = await userData.cartData;
        // console.log(cartData[req.body.itemId],"cartdata");
        if(cartData[req.body.itemId]>0){
            cartData[req.body.itemId]-= 1;
        }
        await User.findByIdAndUpdate(req.body.userId,{cartData});
        res.json({success: true, message: "Removed From Cart"})
    } catch (error) {
        console.log(error);
        res.json({success: false, message: "Error"});
    }
})

//get data from cart
router.post('/cart/get',middleware, async (req, res) => {
    try {
        const userData = await User.findById(req.body.userId);
        const cartData = await userData.cartData;
        res.json({success: true,cartData})
    } catch (error) {
        console.log(error);
        res.json({success: false, message: "Error"});
    }
})

module.exports = router