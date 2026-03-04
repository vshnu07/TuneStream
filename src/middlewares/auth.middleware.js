const jwt=require('jsonwebtoken');



async function authArtist(request,response,next){
    const token=request.cookies.token;

    if(!token){
        return response.status(401).json({
            message:"Unauthorized"
        })
    }

    try{
        const decoded= jwt.verify(token,process.env.JWT)

        if(decoded.role!=="artist"){
            return response.status(403).json({
                message:"You are not authorized to perform this action"
            })
        }
        request.user=decoded
        next();
    }
    catch(e){
        console.log(e);
        return response.status(401).json({
            message:"Unauthorized"
        })
    }
}

async function authuser(request,response,next){
    const token=request.cookies.token;

    if(!token){
        return response.status(401).json({
            message:"Unauthorized"
        })
    }

    try{
        const decoded= jwt.verify(token,process.env.JWT)

        if(decoded.role!=="user"){
            return response.status(403).json({
                message:"You are not authorized to perform this action"
            })
        }

        request.user=decoded
        next();

    }
    catch(e){
        console.log(e);
        return response.status(401).json({
            message:"Unauthorized"
        })
    }
}


module.exports={authArtist,authuser};