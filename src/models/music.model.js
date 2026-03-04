const mongoose=require('mongoose');


const musicschema=new mongoose.Schema({
    uri:{   //like a unique identifier for the music track
        type:String,
        required:true,
    },
    title:{
        type:String,
        required:true,
    },
    artist:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"user",
        required:true
    }
}) 


const musicmodel=mongoose.model("music",musicschema)

module.exports=musicmodel;