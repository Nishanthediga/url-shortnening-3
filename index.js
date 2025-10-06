const express = require("express");
const path=require("path")
const { connectDB } = require("./connection");
const urlRoute = require("./routes/url");
const staticRoute = require("./routes/staticRouter");
const userRoute=require("./routes/user")
const cookieParser=require('cookie-parser')
const { restrictToLoggedinUserOnly,checkAuth } = require("./middlewares/auth");


const app = express();
const PORT = 8001;


app.set('view engine','ejs');
app.set('views',path.resolve('./views'))


app.use(cookieParser())
app.use(express.json());
app.use(express.urlencoded({extended:false}))



connectDB("mongodb://127.0.0.1:27017/short-url").then(() =>
  console.log("MongoDB connected sucessfully")
);

app.use("/url", restrictToLoggedinUserOnly,urlRoute);//this middleware run only when any request come in '/url'
app.use("/",checkAuth,staticRoute)
app.use("/user",userRoute)

app.listen(PORT, () => console.log(`Server started at port ${PORT}`));
