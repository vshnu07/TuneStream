const{ImageKit}=require('@imagekit/nodejs');

const imagekitclient=new ImageKit({
    privateKey:process.env.IMAGEKITKEY
})



async function uploadfile(file){
    const result=await imagekitclient.files.upload({
        file,
        fileName:"music_"+Date.now(),
        folder:"spotify"
    })

    return result;
}


module.exports={uploadfile}