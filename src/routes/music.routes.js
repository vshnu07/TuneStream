const express=require('express');
const musiccontroller=require('../controllers/music.controller');
const multer=require('multer');
const authmiddleware=require('../middlewares/auth.middleware');


const router=express.Router();

const upload=multer({
    storage:multer.memoryStorage()
});

router.post('/upload', authmiddleware.authArtist, upload.single('music'), musiccontroller.createmusic)

router.post('/album',authmiddleware.authArtist,musiccontroller.createalbum)


router.get('/',authmiddleware.authuser, musiccontroller.getallmusic)

router.get('/albums',authmiddleware.authuser,musiccontroller.getallalbum)

router.get("/albums/:albumid",authmiddleware.authuser,musiccontroller.getalbumbyid)

module.exports=router;