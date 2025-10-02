module.exports = (sequelize,DataTypes) => {
    const User = sequelize.define('user',{
        user_id:{
            type : DataTypes.INTEGER,
            primaryKey : true,
            autoIncrement : true,
            allowNull : false
        },
        user_role:{
            type : DataTypes.STRING,
            allowNull : false
        },
        username:{
            type : DataTypes.STRING,
            allowNull : false
        },
        email:{
            type : DataTypes.STRING,
            allowNull : false
        },
        password:{
            type : DataTypes.STRING,
            allowNull : false
        },
        status:{
            type : DataTypes.BOOLEAN,
            allowNull : false
        },
        createdOn:{
            type : DataTypes.DATE,
            allowNull : false
        },
        updatedOn:{
            type : DataTypes.DATE,
            allowNull : true
        }
    },{
        tableName : 'tbl_user',
        timestamps : false
    });
    return User;
}