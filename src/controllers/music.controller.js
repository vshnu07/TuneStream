const musicmodel=require('../models/music.model');
const albummodel=require('../models/album.model');
const jwt=require('jsonwebtoken');
const {uploadfile}=require("../services/storage.service")

async function createmusic(request,response){


    const{title}=request.body
    const file=request.file;


     const result=await uploadfile(file.buffer.toString('base64'))

     const newmusic=await musicmodel.create({
        uri:result.url,
        title,
        artist:request.user.id
     })

     response.status(201).json({
        message:"Music created successfully",
        music:newmusic
     })
}

async function createalbum(request,response){



        const{title,musics}=request.body

        const album=await albummodel.create({
            title,
            artist:request.user.id,
            musics:musics
        })
        response.status(201).json({
            message:"Album created successfully",
            album:{
                id:album._id,
                title:album.title,
                musics:album.musics,
                artist:album.artist
            }
        })

}


async function getallmusic(request,response){
    const musics=await musicmodel.find().limit(30).populate("artist","username email")

    response.status(200).json({
        message:"Musics fetched successfully",
        musics:musics
    })
}

async function getallalbum(request,response){
    const album=await albummodel.find().select("title artist").populate("artist","username email")

    response.status(200).json({
        message:"Albums fetched successfully",
        album:album
    })
}


async function getalbumbyid(request,response){
    const{albumid}=request.params

    const album=await albummodel.findById(albumid).populate("artist","username email").populate("musics")

    response.status(200).json({
        message:"Album fetched successfully",
        album:album
    })
}
module.exports={createmusic,createalbum,getallmusic,getallalbum,getalbumbyid}