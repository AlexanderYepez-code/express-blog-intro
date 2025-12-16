import express from "express";
import blogArray from "./post.js"


const app = express();
const port = 5000;

app.use(express.static("public"));

app.get("/", (req, res)=> {
    res.send("Server del mio blog");
});

app.get("/bacheca", (req, res)=> {
    res.json(blogArray);

});
app.listen(port, function() {

    console.log("il server è in ascolto sulla porta "+ port);
})