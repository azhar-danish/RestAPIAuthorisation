const {Sequelize,DataTypes} = require('sequelize');

const sequelize = new Sequelize(process.env.DB_NAME,process.env.DB_USERNAME,process.env.DB_PASSWORD,{
    host : process.env.HOST,
    port : process.env.DB_PORT,
    dialect : process.env.DIALECT,
    pool :{
        max:parseInt(process.env.DB_MAX),
        min:parseInt(process.env.DB_MIN),
        acquire:30000,
        idle:10000,
    }
});

sequelize.authenticate()
.then(()=>console.log('DB connected succesfully...'))
.catch((error)=>console.log(error));

const db = {}
db.Sequelize = Sequelize;
db.sequelize = sequelize;

const user = require('../models/userModel')(sequelize,DataTypes);
db.User = user;

module.exports = db;