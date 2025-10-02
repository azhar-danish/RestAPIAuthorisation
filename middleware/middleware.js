const jwt = require('jsonwebtoken');
const path = require('path');
const allRolesPath = path.resolve('roles.txt');
const fs = require('fs');

const authenticate = async(req,res,next) => {
    try{
        let token = '';
        let auth_header = req.header('Authorization');
        if(!auth_header){
            return res.status(400).send({error:'Authorized token is missing or empty'});
        } else if(auth_header.startsWith('Bearer')){
            token = auth_header.split(" ")[1];
            let verifyToken = jwt.verify(token,process.env.JWT_SECRET);
            if(!verifyToken){
                return res.status(400).send({error:'Token is not valid'});
            } else {
                req.user_detail = verifyToken
                next();
            }
        }
    }catch(err){
        return res.status(400).send({error:'You are not authenticated user2:'+err});
    }
}


const authorised = scopes =>{
    return (req,res,next) => {
        let task = scopes.split('.')[1];
        let user_role = req.user_detail.role;
        fs.readFile(allRolesPath,(err,data)=>{
            if(err){
                return res.status(400).send({error:"Error in reading roles.txt"+err});
            }
            let roles = JSON.parse(data.toString());
            let rights = roles.filter((i) => i.role == user_role);
            console.log(rights);
            if(rights.length > 0){
                let access_rights = rights[0].scopes.tasks;
                if(access_rights.includes(task)){
                    next();
                } else {
                    res.status(400).send({error:'User has not access for this task'})
                }
            } else {
                res.status(400).send({error:'User has not access for this task'})
            }

        })
    }
}

module.exports = {
    authenticate,
    authorised,
}