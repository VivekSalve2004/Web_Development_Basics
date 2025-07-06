import express from "express";
const app = express();

app.get("/", (req , res) => {
    res.send("<h1>Home Page</h1>");
})

app.get("/about", (req , res) => {
    res.send("<h1>About Myself</h1><p>My Name is Vivek</p>");
})

app.get("/contacts", (req , res) => {
    res.send("<h1>Contact us</h1><h2><i>9284569095</i></h2>");
})

app.listen(3000 , () => {
    console.log("Server listening on port 3000...")
})