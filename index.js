import express from "express";
import morgan from "morgan";
import dotenv from "dotenv";
import { urlencoded } from "express";
const port = 3000;
const app = express();

app.use(express.urlencoded({extended: true}));
app.use(morgan('tiny'))

app.get("/" ,(req, res) =>{
    res.send("Bom dia!")
});
app.listen(port, ()=> console.log(`Server running on port ${port}`)
)
