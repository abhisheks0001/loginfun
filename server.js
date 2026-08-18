const express = require("express");

const app = express();

const axios = require("axios");

const port = 8080;

app.set("view engine", "ejs");

app.use(express.static("public"));
app.use(express.urlencoded({ extended: true }));

app.get("/" , (req, res)=>{
    res.render("login");
});

app.post("/login" , (req,res)=>{
    const {email , password} = req.body;

    console.log(email);
    console.log(password);

    if(email == "abhi@gmail.com" && password== "abhi12"){
        res.redirect("dashboard");
    } else {
        res.send("Invalid Credentials");
    }
});

app.get("/register" , (req,res)=>{
    res.render("register");
});

app.get("/dashboard" ,async (req,res) =>{
    let result = await axios.get("https://dummyjson.com/products");
    const products = result.data.products;
    res.render("dashboard" , {products});
});

app.listen(port , () => {
    console.log(`Server is listening on port ${port}`);
});