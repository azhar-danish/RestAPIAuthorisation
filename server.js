require('dotenv').config();
const express = require('express');
const cors = require('cors');

const PORT = process.env.PORT;
const app = express();

//application level middleware
app.use(cors({origin:"https://localhost:8086"}))
app.use(express.json());
app.use(express.urlencoded({extended:false}));

//router
const userRoutes = require('./routes/userRoutes');
app.use('/api/user',userRoutes);

app.use('/',(req,res)=>{
    res.status(200).send({message:'welcome to my website....'});
})
app.listen(PORT,()=>console.log(`Server is running on ${PORT}`));


