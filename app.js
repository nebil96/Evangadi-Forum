require("dotenv").config()
const express = require ("express");
const app =  express();
const cors = require("cors");

const port = 5004;

//user routes middleware file
const useRoutes = require("./routes/userRouter")
//question routes middleware  file
const questionRoute = require("./routes/questionRoute")
//answe routes middleware file
const answerRoute = require("./routes/answerRoute");
//user routes middleware file

// db connection config
const dbConnection = require("./DB/dbConfig");
const authMiddleWare = require("./middleWare/authMiddleware");

// cors middleware, allows the React app to call this API
app.use(cors());

// json middleware to extract json data
app.use(express.json())

//user routes middleware 
app.use("/api/users", useRoutes)

//question routes middleware 
app.use("/api/questions", authMiddleWare, questionRoute)

//answers routes middleware
app.use("/api/answers", authMiddleWare, answerRoute);

async function start() {
    try{
        const result = await dbConnection.execute("select 'test' ")
        await app.listen(port)
        console.log("db connection established")
        console.log(`Working on port  ${port}`)
    }catch (error){
        console.log(error.message)
    }
}
start()

