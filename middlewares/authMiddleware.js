const jwt = require('jsonwebtoken')

const authMiddleware = (req,res,next)=>{
    console.log('Inside Authonication middleware');
    const token =req.headers['authorization'].split(" ")[1]
    console.log(token)
    if(token){
        try{
            const jwtResponse = jwt.verify(token,process.env.JWTSECRET)
            console.log(jwtResponse);
            req.payload = jwtResponse.email
            next()
            
        }catch(err){
            res.status(401).json("Unauthorized user.... Please Login  ")
        }
        }
        else{
            res.status(401).json("Unauthorized user.... Please Login ")
        }
    
    
}

module.exports = authMiddleware