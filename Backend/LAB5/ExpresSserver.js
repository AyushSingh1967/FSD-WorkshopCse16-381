import express from "express";
const app = express();
app.use(express. json()) ;
const userData =[{
    id : 101 ,
    name : "Abc" ,
    email : "cm@abes.calll.in"
}]
app.get("/msg",(req,res)=>{
    res.status(200).json ({
        message : "Welcome User" ,

    });
});
app.get("/user",(req,res)=>{
    res.status(200).json({
        message : "User data fetched successfully",
        userData }) ;
    });
app.post("/create", (req,res)=>{
    const { id, name, email } = req.body;
    const newUser = { id, name, email };
    userData.push(newUser);
    res.status(201).json({
        message: "User created successfully",
        user: newUser
    });
});
app.listen(4001, ()=>{
    console.log("server is running on port number 4001")
})
