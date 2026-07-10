const mongoose = require('mongoose');

const serviceSchema = new mongoose.Schema({
    title: { 
        type: String, 
        required: [true, 'Service title is required'] 
    },
    description: { 
        type: String, 
        required: [true, 'Service description is required'] 
    },
    image_url: { 
        type: String, 
        default: 'https://via.placeholder.com/150' // Agar image na ho toh placeholder chalega
    },
    category: { 
        type: String, 
        required: [true, 'Category is required'] 
    }
}, { 
    timestamps: { createdAt: 'created_at', updatedAt: 'updated_at' } // Yeh automatic created_at bana dega
});

module.exports = mongoose.model('Service', serviceSchema);