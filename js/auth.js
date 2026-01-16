class AuthSystem {
  constructor() {
    this.currentUser = null
    this.init()
  }

  init() {
    const savedUser = localStorage.getItem("currentUser")
    if (savedUser) {
      this.currentUser = JSON.parse(savedUser)
      this.updateUI()
    }

    this.checkPageAccess()
  }

  checkPageAccess() {
    const currentPage = window.location.pathname
    const isLoginPage = currentPage.includes("login.html")
    const isSignupPage = currentPage.includes("signup.html")
    const isAdminPage = currentPage.includes("moatsmabdeen2008@!@!")

    if (!isLoginPage && !isSignupPage && !this.isLoggedIn()) {
      window.location.href = "login.html"
      return
    }

    if (isAdminPage && !this.isAdmin()) {
      alert("صفحة محمية - يجب أن تكون مسؤولاً للوصول")
      window.location.href = "/index.html"
      return
    }
  }

  async login(email, password) {
    // Check for admin
    if (email === "moatsmabdeen118@gmail.com" && password === "moatsmabdeen2008@@!!@@!!") {
      this.currentUser = {
        id: 1,
        email: email,
        name: "Admin",
        isAdmin: true,
      }
      localStorage.setItem("currentUser", JSON.stringify(this.currentUser))
      this.updateUI()
      return { success: true }
    }

    // Check regular users
    const users = JSON.parse(localStorage.getItem("users") || "[]")
    const user = users.find((u) => u.email === email && u.password === password)

    if (user) {
      const userForSession = { ...user }
      delete userForSession.password
      this.currentUser = userForSession
      localStorage.setItem("currentUser", JSON.stringify(this.currentUser))
      this.updateUI()
      return { success: true }
    }

    return { success: false, error: "البريد الإلكتروني أو كلمة المرور غير صحيحة" }
  }

  logout() {
    this.currentUser = null
    localStorage.removeItem("currentUser")
    window.location.href = "login.html"
  }

  updateUI() {
    const loginBtn = document.getElementById("loginBtn")
    const profileBtn = document.getElementById("profileBtn")
    const logoutBtn = document.getElementById("logoutBtn")

    if (this.currentUser) {
      if (loginBtn) loginBtn.style.display = "none"
      if (profileBtn) profileBtn.style.display = "flex"
      if (logoutBtn) logoutBtn.style.display = "flex"
    } else {
      if (loginBtn) loginBtn.style.display = "flex"
      if (profileBtn) profileBtn.style.display = "none"
      if (logoutBtn) logoutBtn.style.display = "none"
    }
  }

  isLoggedIn() {
    return this.currentUser !== null
  }

  isAdmin() {
    return this.currentUser && this.currentUser.isAdmin === true
  }

  getCurrentUser() {
    return this.currentUser
  }
}

// Initialize auth system
const auth = new AuthSystem()

// Logout function
function logout() {
  if (confirm("هل تريد تسجيل الخروج؟")) {
    auth.logout()
  }
}
