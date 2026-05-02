const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

// FIXED CORS
app.use(cors({
  origin: "*"
}));

app.use(express.json());

//  CLEAN CONNECTION
mongoose.connect("mongodb://127.0.0.1:27017/smartCampusDB")
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log(" DB Error:", err));

/*  MODELS*/

const Inquiry = mongoose.model("Inquiry", new mongoose.Schema({
  fullName: String,
  phone: String,
  className: String,
}, { timestamps: true }));

const Admission = mongoose.model("Admission", new mongoose.Schema({
  firstName: String,
  lastName: String,
  dob: String,
  course: String,
  phone: String,
  email: String,
  address: String,
  mode: String,
}, { timestamps: true }));

const Contact = mongoose.model("Contact", new mongoose.Schema({
  fullName: String,
  email: String,
  subject: String,
  message: String,
}, { timestamps: true }));

/*  ROUTES */

// Test
app.get("/", (req, res) => {
  res.send(" Backend is Working!");
});

// TEST SAVE
app.get("/test-save", async (req, res) => {
  try {
    await new Admission({
      firstName: "Test",
      lastName: "User",
      course: "B.Sc",
      phone: "1234567890"
    }).save();

    res.send("Test Data Saved ");
  } catch (err) {
    res.send("Error ");
  }
});

// Inquiry
app.post("/api/inquiry", async (req, res) => {
  try {
    console.log("Inquiry ", req.body);
    await new Inquiry(req.body).save();
    res.json({ status: "success" });
  } catch (error) {
    console.log(error);
    res.json({ status: "error" });
  }
});

// Admission
app.post("/api/admission", async (req, res) => {
  try {
    console.log("Admission Data ", req.body);
    await new Admission(req.body).save();
    res.json({ status: "success" });
  } catch (error) {
    console.log(error);
    res.json({ status: "error" });
  }
});

// Contact
app.post("/api/contact", async (req, res) => {
  try {
    console.log("Contact ", req.body);
    await new Contact(req.body).save();
    res.json({ status: "success" });
  } catch (error) {
    console.log(error);
    res.json({ status: "error" });
  }
});

// Server
app.listen(5000, () => {
  console.log(" Server running on port 5000");
});