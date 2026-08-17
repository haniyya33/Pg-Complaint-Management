const complaintForm = document.getElementById("complaintForm");
const complaintList = document.getElementById("complaintList");
const message = document.getElementById("message");
const search = document.getElementById("search");

let complaints = [];

// Submit complaint
complaintForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const room = document.getElementById("room").value.trim();
    const contact = document.getElementById("contact").value.trim();
    const category = document.getElementById("category").value;
    const priority = document.getElementById("priority").value;
    const description = document.getElementById("description").value.trim();

    if (!name || !room || !contact || !category || !priority || !description) {
        message.textContent = "Please fill in all the fields.";
        message.style.color = "red";
        return;
    }

    const complaint = {
        id: Date.now(),
        name: name,
        room: room,
        contact: contact,
        category: category,
        priority: priority,
        description: description,
        status: "Pending"
    };

    complaints.push(complaint);

    message.textContent = "Complaint submitted successfully!";
    message.style.color = "green";

    complaintForm.reset();

    displayComplaints(complaints);
});


// Display complaints
function displayComplaints(list) {

    complaintList.innerHTML = "";

    if (list.length === 0) {
        complaintList.innerHTML = "<p>No complaints found.</p>";
        return;
    }

    list.forEach(function (complaint) {

        const card = document.createElement("div");
        card.className = "complaint-card";

        card.innerHTML = `
            <h3>${complaint.category} Complaint</h3>
            <p><strong>Resident:</strong> ${complaint.name}</p>
            <p><strong>Room:</strong> ${complaint.room}</p>
            <p><strong>Contact:</strong> ${complaint.contact}</p>
            <p><strong>Priority:</strong> ${complaint.priority}</p>
            <p><strong>Description:</strong> ${complaint.description}</p>
            <p class="status"><strong>Status:</strong> ${complaint.status}</p>
            <button class="delete-btn" onclick="deleteComplaint(${complaint.id})">
                Delete
            </button>
        `;

        complaintList.appendChild(card);
    });
}


// Delete complaint
function deleteComplaint(id) {

    complaints = complaints.filter(function (complaint) {
        return complaint.id !== id;
    });

    displayComplaints(complaints);

    message.textContent = "Complaint deleted.";
    message.style.color = "red";
}


// Search complaints
search.addEventListener("input", function () {

    const searchText = search.value.toLowerCase();

    const filteredComplaints = complaints.filter(function (complaint) {

        return (
            complaint.name.toLowerCase().includes(searchText) ||
            complaint.category.toLowerCase().includes(searchText) ||
            complaint.room.toLowerCase().includes(searchText)
        );

    });

    displayComplaints(filteredComplaints);
});