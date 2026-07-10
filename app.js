const API_URL = '/api/services';

const serviceForm = document.getElementById('service-form');
const servicesTableBody = document.getElementById('services-table-body');
const submitBtn = document.getElementById('submit-btn');
const cancelBtn = document.getElementById('cancel-btn');
const formTitle = document.getElementById('form-title');

const serviceIdInput = document.getElementById('service-id');
const titleInput = document.getElementById('title');
const categoryInput = document.getElementById('category');
const imageUrlInput = document.getElementById('image_url');
const descriptionInput = document.getElementById('description');

document.addEventListener('DOMContentLoaded', fetchServices);

// READ DATA
async function fetchServices() {
    try {
        const response = await fetch(API_URL);
        const services = await response.json();
        servicesTableBody.innerHTML = '';

        if (!services || services.length === 0) {
            servicesTableBody.innerHTML = `<tr><td colspan="5" style="text-align:center;">No services found. Add some!</td></tr>`;
            return;
        }

        services.forEach(service => {
            const tr = document.createElement('tr');
            tr.innerHTML = `
                <td><img src="${service.image_url || 'https://via.placeholder.com/150'}" style="width:50px; height:50px; object-fit:cover;"></td>
                <td><strong>${service.title}</strong></td>
                <td>${service.category}</td>
                <td>${service.description}</td>
                <td>
                    <button class="btn btn-edit" onclick="editServiceSetup('${service._id}', '${service.title}', '${service.category}', '${service.image_url}', '${service.description}')">Edit</button>
                    <button class="btn btn-delete" onclick="deleteService('${service._id}')">Delete</button>
                </td>
            `;
            servicesTableBody.appendChild(tr);
        });
    } catch (err) {
        console.error('Fetch error:', err);
    }
}

// CREATE & UPDATE
serviceForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    const id = serviceIdInput.value;
    const serviceData = {
        title: titleInput.value,
        category: categoryInput.value,
        image_url: imageUrlInput.value || 'https://via.placeholder.com/150',
        description: descriptionInput.value
    };

    try {
        let response;
        if (id) {
            response = await fetch(`${API_URL}/${id}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(serviceData)
            });
        } else {
            response = await fetch(API_URL, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(serviceData)
            });
        }

        const result = await response.json();
        
        // Agar success property backend se true aaye ya direct data return ho
        if (result.success || result._id || result.data) {
            alert("Data Saved Successfully! 🎉");
            resetForm();
            fetchServices(); 
        } else {
            alert('Backend error: ' + JSON.stringify(result));
        }
    } catch (err) {
        alert('Frontend Script Error: Check Browser Console!');
        console.error('Submit error:', err);
    }
});

function editServiceSetup(id, title, category, image_url, description) {
    serviceIdInput.value = id;
    titleInput.value = title;
    categoryInput.value = category;
    imageUrlInput.value = image_url === 'undefined' ? '' : image_url;
    descriptionInput.value = description;

    formTitle.innerText = "Edit Existing Service";
    submitBtn.innerText = "Update Service";
    cancelBtn.style.display = "inline-block";
}

cancelBtn.addEventListener('click', resetForm);

function resetForm() {
    serviceForm.reset();
    serviceIdInput.value = '';
    formTitle.innerText = "Add New Service";
    submitBtn.innerText = "Add Service";
    cancelBtn.style.display = "none";
}

// DELETE
async function deleteService(id) {
    if (confirm("Are you sure you want to delete this service?")) {
        try {
            const response = await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
            const result = await response.json();
            if (result.success) {
                alert("Deleted successfully!");
                fetchServices();
            }
        } catch (err) {
            console.error('Delete error:', err);
        }
    }
}