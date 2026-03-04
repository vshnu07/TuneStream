const express=require('express');
const cookieParser=require('cookie-parser');
const authrouters=require('./routes/auth.routes');
const musicrouters=require('./routes/music.routes');




const app=express();
app.use(express.json())
app.use(cookieParser());
app.use('/api/music',musicrouters)

app.use('/api/auth',authrouters)



module.exports=app