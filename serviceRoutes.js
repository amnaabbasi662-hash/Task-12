const express = require('express');
const router = express.Router();
const Service = require('../models/service'); // Yeh line aisi honi chahiye!

// 1. CREATE (POST /api/services)
router.post('/services', async (req, res) => {
    try {
        const { title, description, image_url, category } = req.body;
        
        if (!title || !description || !category) {
            return res.status(400).json({ success: false, message: "Required fields are missing!" });
        }

        const newService = new Service({ title, description, image_url, category });
        const savedService = await newService.save();
        
        res.status(201).json({ success: true, message: "Service added successfully!", data: savedService });
    } catch (err) {
        res.status(500).json({ success: false, error: err.message });
    }
});

// 2. READ ALL (GET /api/services)
router.get('/services', async (req, res) => {
    try {
        const allServices = await Service.find().sort({ created_at: -1 });
        res.status(200).json(allServices);
    } catch (err) {
        res.status(500).json({ success: false, error: err.message });
    }
});

// 3. UPDATE (PUT /api/services/:id)
router.put('/services/:id', async (req, res) => {
    try {
        const { title, description, image_url, category } = req.body;
        const updatedService = await Service.findByIdAndUpdate(
            req.params.id,
            { title, description, image_url, category },
            { new: true }
        );
        res.status(200).json({ success: true, message: "Service updated successfully!", data: updatedService });
    } catch (err) {
        res.status(500).json({ success: false, error: err.message });
    }
});

// 4. DELETE (DELETE /api/services/:id)
router.delete('/services/:id', async (req, res) => {
    try {
        await Service.findByIdAndDelete(req.params.id);
        res.status(200).json({ success: true, message: "Service deleted successfully!" });
    } catch (err) {
        res.status(500).json({ success: false, error: err.message });
    }
});

module.exports = router;