const jwt=require('jsonwebtoken');
const revokedToken=new Set()
function authenticate(request,response,next)
{
    const token=request.headers["authorization"]
    if(!token)
    {
        response.status(401).send("Authorization missing");
    }
    try{
        const decoded=jwt.verify(token)
        next();
    }
    catch(error){
       response.status(401).send("Authorization failed");
    }
}