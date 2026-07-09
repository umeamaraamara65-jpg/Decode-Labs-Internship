require("dotenv").config(); 
const express = require('express');
const connectDB = require("./config/db");
const studentRoutes = require("./routes/studentRoutes"); 

const app = express();

app.use(express.json());
connectDB(); 

let users = []; 

app.get("/", (req, res) => {
    res.send("Welcome to Backend API");
});

app.use("/students", studentRoutes); 

app.get("/users", (req, res) => {
    res.status(200).json({
        message: "Users retrieved successfully",
        users: users
    });
});

app.post("/users", (req, res) => {
    const { name, email } = req.body;

    if (!name || !email) {
        return res.status(400).json({
            error: "Name and Email are required"
        });
    }

    const newUser = { 
        id: users.length + 1, 
        name, 
        email 
    };
    
    users.push(newUser); 

    return res.status(201).json({
        message: "User Added Successfully",
        user: newUser
    });
});
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});