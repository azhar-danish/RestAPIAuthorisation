const db = require('../models/index');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = db.User;

const addUser = async (req,res) => {
    let {email,password} = req.body;
        let emailExist = await User.findOne({where:{email}});
        if(!emailExist){
            let salt = await bcrypt.genSalt(10);
            const hash_password = await bcrypt.hash(password,salt);
            req.body.password = hash_password;
            req.body.createdOn = new Date();
            let user_data = req.body;
            let result = await User.create(user_data);
            if(result){
                const SECRET_KEY = process.env.JWT_SECRET;
                const user_info = {id:{user_id:result.user_id}};
                const authToken = jwt.sign(user_info,SECRET_KEY);
                res.status(200).send({result,authToken});
            } else {
                 res.status(400).send({error:'Something went wrong.Please try again'});
            }
        } else {
            res.status(400).send({error:"Email exists in the systme.Please use another email"});
        }
}

const getUser = async(req,res) => {
    let result = await User.findAll();
    res.status(200).send(result);
    
}

const login = async(req,res)=>{
    let {email,password} = req.body;
    let emailExist = await User.findOne({where:{email}});
    if(emailExist){
        let verifyPassword = await bcrypt.compare(password,emailExist.password);
        if(verifyPassword){
            // let user_id = {user:{id:emailExist.user_id,role:emailExist.role}};
            let user_id =  {
                userId: emailExist.user_id,
                role:emailExist.user_role
            };
            let authToken = jwt.sign(user_id,process.env.JWT_SECRET,{expiresIn:'1h'});
            res.status(200).send({emailExist,authToken});
        } else {
            res.status(400).send({error:'Password doest not match.'});
    }       
    }else{
        res.status(400).send({error:'Email doest not exist in our system'});
    }
}

module.exports = {
    addUser,
    getUser,
    login
};