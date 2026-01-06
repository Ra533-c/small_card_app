import express from 'express';
import ejs from 'ejs';
import path from 'path';
import { fileURLToPath } from 'url';
import mongoose from 'mongoose';
import User from './models/user.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();

const port = 3000;
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.use(express.static(path.join(__dirname, "public")));
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

mongoose.connect("mongodb://localhost:27017/cardapp")
    .then(() => { console.log("Mongodb connected"); })
    .catch((e) => { console.log(e); });

app.get("/", (req, res) => {
    res.render("index");
})
app.get("/read", async (req, res) => {
    let users = await User.find({});
    res.render("read", { users });
})
app.post("/create", async (req, res) => {
    let { name, email, 'imageURL': imageURL } = req.body;
    console.log(name, email, imageURL);
    if (!name || !email || !imageURL) {
        return res.redirect("/");
    }

    await User.create({
        name,
        email,
        imageURL
    });
    res.redirect("/read");
});

app.get("/delete/:id", async (req, res) => {
    let { id } = req.params;
    let deletedUser = await User.findByIdAndDelete(id);
    console.log("Deleted User", deletedUser);
    res.redirect("/read");
});

app.get("/edit/:id", async (req,res)=>{
    let {id} = req.params;
    let user = await User.findById(id);
    console.log(id , user);
    res.render("edit", {user});
});

app.post("/update/:id" , async (req,res)=>{
    let {id} = req.params;
    let {name , email , imageURL} = req.body;
    console.log(id , name , email , imageURL);
    let updatedUser = await User.findByIdAndUpdate(id , {
        name ,
        imageURL,
        email
    });
    console.log("Updated User" , updatedUser);
    res.redirect("/read");
});

app.listen(port, () => { console.log(`Server is running on http://localhost:${port}`); });