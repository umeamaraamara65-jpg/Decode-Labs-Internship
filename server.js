const express = require('express');
const app = express();

app.use(express.json());

let users = []; 

// 1. Root Route
app.get("/", (req, res) => {
    res.send("Welcome to Backend API");
});

// 2. GET API - Users list retrieve karne ke liye
app.get("/users", (req, res) => {
    res.status(200).json({
        message: "Users retrieved successfully",
        users: users
    });
});

// 3. POST API - Naya user add aur validate karne ke liye
app.post("/users", (req, res) => {
    const { name, email } = req.body;

    // Validation: Check karein ke name aur email dono mojood hain ya nahi
    if (!name || !email) {
        return res.status(400).json({
            error: "Name and Email are required"
        });
    }

    // Naya user object automatic unique ID ke sath
    const newUser = { 
        id: users.length + 1, 
        name, 
        email 
    };
    
    users.push(newUser); 

    // Success response with 201 Created status
    return res.status(201).json({
        message: "User Added Successfully",
        user: newUser
    });
});

// 4. Server Listen Logic
app.listen(3000, () => {
    console.log("Server is running on port 3000");
});