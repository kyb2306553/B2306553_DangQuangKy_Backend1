const express = require("express");
const cors = require("cors");
const contactsRouter = require("D:/contactbook-backend/app/routes/contact.route");
const ApiError = require("D:/contactbook-backend/app/api-error");

const app = express();

app.use(cors());
app.use(express.json());


app.get("/", (req, res) => {
    res.json({message: "Welcome to contact book application."});
});

app.use("/api/contacts", contactsRouter);

//handle 404 response
app.use((req, res, next)=>{
    return next(new ApiError(404, "Resource not found"));
});

app.use((err, req, res, next)=>{
    return res.status(error.statusCode || 500).json({
        message: error.message || "Internal Server Error",
    });
});

module.exports = app;