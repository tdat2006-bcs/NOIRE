
const SESSION_KEY = "noire_current_user";

// Đăng nhập
function login(email, password) {
    const users = getUsers();

    const user = users.find(u =>
        u.email.toLowerCase() === email.trim().toLowerCase() &&
        u.password === password
    );

    if (!user) {
        return {
            success: false,
            message: "Email hoặc mật khẩu không chính xác!"
        };
    }

    const session = {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role
    };

    localStorage.setItem(
        SESSION_KEY,
        JSON.stringify(session)
    );

    return {
        success: true,
        role: user.role
    };
}

// Đăng ký
function register(name, email, password) {
    if (!name.trim() || !email.trim() || !password) {
        return {
            success: false,
            message: "Vui lòng nhập đầy đủ thông tin!"
        };
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
        return {
            success: false,
            message: "Email không hợp lệ!"
        };
    }

    if (password.length < 8) {
        return {
            success: false,
            message: "Mật khẩu phải có ít nhất 8 ký tự!"
        };
    }

    const success = addUser({
        name: name.trim(),
        email: email.trim().toLowerCase(),
        password: password,
    });

    if (!success) {
        return {
            success: false,
            message: "Email này đã được đăng ký!"
        };
    }

    return {
        success: true,
        message: "Đăng ký thành công!"
    };
}

// Lấy người dùng hiện tại
function getCurrentUser() {
    return JSON.parse(
        localStorage.getItem(SESSION_KEY) || "null"
    );
}

// Kiểm tra đăng nhập
function requireLogin() {
    const user = getCurrentUser();

    if (!user) {
        window.location.href = "login.html";
        return false;
    }

    return true;
}

// Kiểm tra quyền ADMIN
function requireAdmin() {
    const user = getCurrentUser();

    if (!user) {
        window.location.href = "login.html";
        return false;
    }

    if (user.role !== "admin") {
        window.location.href = "index.html";
        return false;
    }

    return true;
}

// Đăng xuất
function logout() {
    localStorage.removeItem(SESSION_KEY);
    window.location.href = "index.html";
}
