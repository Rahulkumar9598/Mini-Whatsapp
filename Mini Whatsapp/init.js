const mongoose = require("mongoose");
const Chat = require("./models/chat.js");


main().then(()=>{
    console.log("connection successfull")
})
.catch((err )=> {
    console.log(err)
});

async function main() {
  await mongoose.connect('mongodb://127.0.0.1:27017/fakewhatsapp');
    
}
let allChats=[
    {
    from:"rahul",
    to:"rohit",
    msg:"how i can help you",
    created_at:new Date()
    },
    {
    from:"KHUSHI",
    to:"SONI",
    msg:"how i can help you",
    created_at:new Date()
    },
    {
    from:"VINAY",
    to:"PANKAJ",
    msg:"how i can help you",
    created_at:new Date()
    },
    {
    from:"Aayushi",
    to:"Rohit",
    msg:"how i can help you",
    created_at:new Date()
    },


];
Chat.insertMany(allChats)