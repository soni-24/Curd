import express from "express";
import mongoose from "mongoose";
import bodyParser from "body-parser";
import dotenv from "dotenv";
import user from "./models/user.js"
dotenv.config();
const app = express();

app.use(bodyParser.json());

app.post("/create",async(req,res)=>{
    try {
  const newuser = await user.create(req.body);
  res.status(201).json({
    message : "user create successfully ",
    data :newuser
  })
    }
    catch (error) {
        res.status(500).json({ error: error.message });
    }
})
app.get("/user",async(req,res)=>{
    try {
   const users = await user.find();
   res.status(200).json(users)
    }
    catch (error){
res.status(500).json({error:error.message});

    }
})
app.delete("/delete/:id",async(req,res)=>{
try {
await user.findByIdAndDelete(req.params.id);
res.json({message : "user has successfully deleted"})
}
catch(error){
    res.status(500).json({error:error.message});
}

})
app.put("/update/:id",async(req,res)=>{
    try {
        const update = await user.findByIdAndUpdate(
            req.params.id,
            req.body,
            {new : true}
        );
        res.status(200).json(update);
    }
      catch (error){
res.status(500).json({error:error.message});

    }


})


console.log(process.env.PORT)
const PORT = process.env.PORT || 5000;
const MONGODBURL = process.env.MONGODB_URL;

mongoose.connect(MONGODBURL).then(()=>{
    console.log("database has succfully connect");
    app.listen(PORT,()=>{
        console.log(`Server is running port number ${PORT}`)
    })

})
.catch((error)=>{
    console.log(error)
})