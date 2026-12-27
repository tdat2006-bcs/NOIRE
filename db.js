
const DB_KEY = "noire_users";

// Tài khoản mặc định
const defaultUsers = [
    {
        id: 1,
        name: "Administrator",
        email: "admin@noire.com",
        password: "Admin123!",
        role: "admin"
    },
    {
        id: 2,
        name: "NOIRÉ User",
        email: "user@noire.com",
        password: "User123!",
        role: "user"
    }
];

// Khởi tạo database ảo
function initializeDatabase() {
    const users = localStorage.getItem(DB_KEY);

    if (!users) {
        localStorage.setItem(
            DB_KEY,
            JSON.stringify(defaultUsers)
        );
    }
}

// Lấy danh sách tài khoản
function getUsers() {
    return JSON.parse(
        localStorage.getItem(DB_KEY) || "[]"
    );
}

// Lưu danh sách tài khoản
function saveUsers(users) {
    localStorage.setItem(
        DB_KEY,
        JSON.stringify(users)
    );
}

// Thêm tài khoản
function addUser(user) {
    const users = getUsers();

    const exists = users.some(
        item => item.email.toLowerCase() === user.email.toLowerCase()
    );

    if (exists) {
        return false;
    }

    users.push({
        id: Date.now(),
        ...user,
        role: "user"
    });

    saveUsers(users);

    return true;
}

initializeDatabase();
