const express = require("express");
const app = express();
const mongoose = require("mongoose");
const path = require("path");
const Chat = require("./models/chat.js");
const methodOverride = require("method-override");
const ExpressError = require("./ExpressError");


app.use(methodOverride("_method")); 
app.set("views",path.join(__dirname,"views"));
app.set("view engine","ejs");

//yaha hamne ye bataya hai ki hamari static(style.css) file kaha se serve hongi
app.use(express.static(path.join(__dirname,"public")));

// req.body se ane wale data ko direct use nhi kar sakte hai usse use karne ke liye data ko parse kiya jata hai
app.use(express.urlencoded({extended:true}));


main().then(()=>{
    console.log("connection successfull")
})
.catch((err )=> {
    console.log(err)
});

async function main() {
  await mongoose.connect('mongodb://127.0.0.1:27017/fakewhatsapp');
    
}
// let chat1 = new Chat({
//     from:"rahul",
//     to:"rohit",
//     msg:"how i can help you",
//     created_at:new Date()
// })
// chat1.save().then((res)=>{
//     console.log(res);
// });
app.get("/chats",async(req,res)=>{
    try{
        let chats = await Chat.find()  
        //Chat.find se database me store data yaha use kar sakte hai yaha chat ek model hai jisem data store hai

      //   console.log(chats)
       res.render("index.ejs",{chats})
    }catch(err){
        next(err);
    }
  
});

app.get("/chats/new",(req,res)=>{
    // throw new ExpressError (404,"page not found");
    res.render("new.ejs");
});

// create route
app.post("/chats",async (req,res,next)=>{
    try{
     let {from ,to, msg}= req.body;
     let newChat = new Chat({
     from:from,
     to:to,
     msg:msg,
     created_at:new Date(),

     });
     await newChat.save();
     res.redirect("/chats");
    }catch(err){
        next(err);
        // yaha jo error genrate hui hai use ham exprees ke default handler ko send ka rahe hai
        // yaha ham try catch ka use na kare to bhi error ko handel kiya ja sakta hai kyuki ham niche express ka defult handler ka use kiya gaya hai
    }
});

// New - Show Route
app.get("/chats/:id",async(req,res,next)=>{
    try{
        let {id} = req.params;
        let chat = await Chat.findById(id);
        if(!chat){
        next( new ExpressError(404,"chat not found"));
        }
        res.render("edit.ejs",{chat});
    }catch(err){
        next(err)
    }
   
});

//Edit Route
app.get("/chats/:id/edit",async (req,res)=>{
    try{
        let {id} = req.params;
        let chat = await Chat.findById(id);
        res.render("edit.ejs",{chat});
    }catch(err){
        next(err)
    }
   
});
// Update Route
app.put("/chats/:id",async (req,res)=>{
    try{
          let {id} = req.params;
          let  {msg:newMsg} = req.body;
          console.log(newMsg);
          let updatedChat = await Chat.findByIdAndUpdate(
          id,
          {msg : newMsg},
          {runValidators:true,new:true}
          );
          console.log(updatedChat);
          res.redirect("/chats");
    }catch(err){
        next(err);
    }
   

});
// Delete Route
app.delete( "/chats/:id",async (req,res)=>{
    try{
         let {id} = req.params;
         let deletedChat = await Chat.findByIdAndDelete(id);
         console.log(deletedChat);
         res.redirect("/chats");
    }catch(err){
        next(err)
    }
   
})


app.get("/",(req,res)=>{
    res.send("root is working ");
});

// here we handle mongoose error
app.use((err,req,res,next)=>{
  console.log(err.name);
  if( err.name="validationError"){
    console.log("this is a validation error");
  }
  next(err)
})

// Error handing middleware
app.use((err,req,res,next)=>{
    let {status=500,message="some error" }=err;
    res.status(status).send(message);
});


app.listen(8000,()=>{
    console.log("server is listing on port 8000");
});