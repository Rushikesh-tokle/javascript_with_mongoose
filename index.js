const mongoose=require('mongoose');
//mongoose.connect('mongodb://127.0.0.01:27017/test');

main().then((res)=>{
    console.log("Connection Successful");
})
.catch((err) =>{
 console.log(err);
})


async function main(){
    await mongoose.connect('mongodb://127.0.0.1:27017/test');
}

const userSchema= new mongoose.Schema({
    name:String,
    email:String,
    age:Number
});

const User=mongoose.model("User",userSchema);
// const Employee=mongoose.model("Employee",userSchema);

// const user1=new User({
//     name:"Rushikesh",
//     email:"rushikesh.tokle.sits.it@gmail.com",
//     age:"21"
// });

// const user2=new User({
//     name:"Rushi",
//     email:"rushik@gmail.com",
//     age:"21"
// });

// user2.save().then((res)=>{
//     console.log("document inserted successfully");
// })
// .catch((err)=>{
//     console.log("Error Occured");
// });



///insert many
// User.insertMany([{
//     name:"shakeshiru",
//     email:"shakeshiru@gmail.com",
//     age:21
// },
// {
//    name:"Shelly",
//     email:"shelly@gmail.com",
//     age:28 
// },
// {
//     name:"Anish",
//     email:"anish@gmail.com",
//     age:30
// }]).then((res)=>{
//     console.log("document inserted");
// })
// .catch((err)=>{
//     console.log(err);
// })

//find
// User.find({age:{$gte:25}}).then((res)=>{
//     console.log(res);
// })
// .catch((err)=>{
//     console.log(err);
// })

//Update
