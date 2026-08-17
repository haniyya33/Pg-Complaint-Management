const express = require("express");

const app = express();

app.use(express.json());

let complaints = [
    {
        id: 1,
        name: "Rahul",
        room: "A101",
        contact: "9876543210",
        category: "Water",
        priority: "High",
        description: "Water leakage in bathroom",
        status: "Pending"
    }
];

// GET - Get all complaints
app.get("/api/complaints", (req, res) => {
    res.json(complaints);
});

// GET - Get one complaint
app.get("/api/complaints/:id", (req, res) => {
    const complaint = complaints.find(c => c.id == req.params.id);

    if (!complaint) {
        return res.status(404).json({ message: "Complaint not found" });
    }

    res.json(complaint);
});

// POST - Create a complaint
app.post("/api/complaints", (req, res) => {

    const complaint = {
        id: complaints.length + 1,
        name: req.body.name,
        room: req.body.room,
        contact: req.body.contact,
        category: req.body.category,
        priority: req.body.priority,
        description: req.body.description,
        status: "Pending"
    };

    complaints.push(complaint);

    res.status(201).json(complaint);
});

// PUT - Update a complaint
app.put("/api/complaints/:id", (req, res) => {

    const complaint = complaints.find(c => c.id == req.params.id);

    if (!complaint) {
        return res.status(404).json({ message: "Complaint not found" });
    }

    complaint.status = req.body.status;
    complaint.priority = req.body.priority;

    res.json(complaint);
});

// DELETE - Delete a complaint
app.delete("/api/complaints/:id", (req, res) => {

    const complaintExists = complaints.some(c => c.id == req.params.id);

    if (!complaintExists) {
        return res.status(404).json({ message: "Complaint not found" });
    }

    complaints = complaints.filter(c => c.id != req.params.id);

    res.json({ message: "Complaint deleted successfully" });
});

app.listen(3000, () => {
    console.log("Server running at http://localhost:3000");
});