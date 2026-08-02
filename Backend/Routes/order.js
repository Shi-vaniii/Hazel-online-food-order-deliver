const express = require('express')
const Order =  require('../Models/Order')
const User =  require('../Models/User')
// const middleware = require('./cart')
const router = express.Router()
const jwt = require('jsonwebtoken');
const Stripe = require('stripe')


const stripe = new Stripe(process.env.STRIPE_SECRET_KET)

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



//place user order for frontend
router.post('/order/place', middleware, async (req, res) => {

    const frontend_url = "http://localhost:3000"

    try {
        const newOrder = new Order({
            userId:req.body.userId,
            items:req.body.items,
            amount:req.body.amount,
            address:req.body.address,
        })
        const hello=await newOrder.save();
        console.log(hello);
        await User.findByIdAndUpdate(req.body.userId,{cartData:{}});

        const line_items = req.body.items.map((item)=>({
            price_data:{
                currency:"inr",
                product_data:{
                    name:item.name,
                },
                unit_amount:item.price*100
            },
            quantity:item.quantity
        }))

        line_items.push({
            price_data:{
                currency:"inr",
                product_data:{
                    name:"Delivery Charges"
                },
                unit_amount:2*100*20
            },
            quantity:1
        })

        const session = await stripe.checkout.sessions.create({
            line_items:line_items,
            mode:'payment',
            success_url:`${frontend_url}/verify?success=true&orderId=${newOrder._id}`,
            cancel_url:`${frontend_url}/verify?success=false&orderId=${newOrder._id}`,
        })

        res.json({success:true,session_url:session.url})

    } catch (error) {
        console.log(error);
        res.json({success: false, message:"Error"})
    }
})

//verify order
router.post('/order/verify', async (req, res) => {
    const {orderId,success} = req.body;
    try {
        if(success=='true') {
            await Order.findByIdAndUpdate(orderId,{payment:true});
            res.json({success:true, message:"Paid"})
        }
        else{
            await Order.findByIdAndDelete(orderId);
            res.json({success:false, message:" Not Paid"})
        }
    } catch (error) {
        console.log(error);
        res.json({success: false, message:"Error"})
    }
})

//user's order
router.post('/order/userorder',middleware, async (req, res)=>{
    try {
        const orders = await Order.find({userId:req.body.userId});
        res.json({success:true, data:orders});
    } catch (error) {
        console.log(error);
        res.json({success: false, message:"Error"})
    }
})

//listing orders for admin pannel
router.get('/order/list', async (req, res)=>{
    try {
        const orders = await Order.find({});
        res.json({success:true, data:orders});
    } catch (error) {
        console.log(error);
        res.json({success: false, message:"Error"})
    }
})

//updating order status
router.post('/order/status', async (req, res)=>{
    try {
        const orders = await Order.findByIdAndUpdate(req.body.orderId,{status:req.body.status});
        res.json({success:true, message:"Status Updated"});
    } catch (error) {
        console.log(error);
        res.json({success: false, message:"Error"})
    }
})

module.exports = router