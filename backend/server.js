const express = require('express');
const mongoose = require('mongoose');
const taskRouter = require('./router/taskRouter');
const cors = require("cors");

const app = express();
app.use(express.json());
app.use(cors());

app.use("/tasks" , taskRouter);

mongoose.connect('mongodb://127.0.0.1:27017/todo-app')
.then(()=>console.log("MongoDB is connected"))
.catch((err)=>console.log("Error While Connecting to Mongodb",err));

app.listen(5000 ,()=>{
    console.log('Server is runnning on http://localhost:5000');
}) 