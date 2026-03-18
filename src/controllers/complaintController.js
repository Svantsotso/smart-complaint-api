const Complaint = require('../models/Complaint');

let complaints = [];

// Create complaint
exports.createComplaint = (req, res) => {
    const { name, category, description } = req.body;

    const complaint = new Complaint(name, category, description);
    complaints.push(complaint);

    res.json(complaint);
};

// Get all complaints
exports.getComplaints = (req, res) => {
    res.json(complaints);
};
