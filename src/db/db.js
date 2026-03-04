const mongoose=require('mongoose');


async function connectDB(){
    try{
        await mongoose.connect(process.env.MONGOOSEURI)
        console.log('Connected to MongoDB');
    }
    catch(e){
        console.log(e.message);
    }
}


module.exports=connectDB;