/* ========================================
NOIRÉ ADMIN DASHBOARD
======================================== */

document.addEventListener("DOMContentLoaded", () => {

// Chặn truy cập trái phép
if (!Auth.requireAdmin()) return;

const currentUser = Auth.getCurrentUser();
const users = Auth.getUsers();

// Welcome
document.getElementById("adminWelcome").textContent =
"Welcome back, " + currentUser.name + "!";

// Statistics
document.getElementById("totalUsers").textContent =
users.length;

document.getElementById("totalAdmins").textContent =
users.filter(user => user.role === "admin").length;

document.getElementById("totalCustomers").textContent =
users.filter(user => user.role === "user").length;

// Account table
const tableBody = document.getElementById("userTableBody");

tableBody.innerHTML = users.map(user => "<tr> <td>${user.id}</td> <td>${escapeHTML(user.name)}</td> <td>${escapeHTML(user.username)}</td> <td>${escapeHTML(user.email)}</td> <td> <span class="role-badge role-${user.role}"> ${user.role.toUpperCase()} </span> </td> </tr>").join("");

// Logout
document.getElementById("adminLogout")
.addEventListener("click", () => Auth.logout());

});

function escapeHTML(value) {
return String(value).replace(/[&<>"']/g, char => ({
"&": "&",
"<": "<",
">": ">",
'"': """,
"'": "'"
})[char]);
}