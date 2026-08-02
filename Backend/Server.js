let express = require('express');
let mongoose = require('mongoose')
let cors = require('cors')
require('dotenv/config.js'); 

//app config
let app = express();
let port = 4000

//middleware
app.use(express.json());
app.use(cors())
app.use(express.urlencoded({ extended: true }));


//db connection
mongoose.connect(process.env.MONGO_URI).then(()=>{
    console.log('Database conneted')
}).catch((err)=>{
    console.log(err);
})

//Routes 
let foodRoutes = require('./Routes/food')
let userRoutes = require('./Routes/user')
let cartRoutes = require('./Routes/cart')
let ordeRoutes = require('./Routes/order')

//api endpoints
app.use('/images',express.static('Uploads'))
app.use('/api',foodRoutes)
app.use('/api',userRoutes)
app.use('/api',cartRoutes)
app.use('/api',ordeRoutes)

app.listen(port,()=>{
    console.log(`server listening on port ${port}`);
})

// mongodb+srv://shivani:Christmastree15@cluster0.rjuienf.mongodb.net/?