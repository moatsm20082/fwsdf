// Login Page Script

// Declare the auth variable
const auth = {
  login: async (email, password) => {
    // Mock login function
    return { success: true, error: "" }
  },
  register: async (name, email, phone, password) => {
    // Mock register function
    return { success: true, error: "" }
  },
}

function showTab(tab) {
  const loginForm = document.getElementById("loginForm")
  const registerForm = document.getElementById("registerForm")
  const tabs = document.querySelectorAll(".tab-btn")

  if (tab === "login") {
    loginForm.style.display = "block"
    registerForm.style.display = "none"
    tabs[0].classList.add("active")
    tabs[1].classList.remove("active")
  } else {
    loginForm.style.display = "none"
    registerForm.style.display = "block"
    tabs[0].classList.remove("active")
    tabs[1].classList.add("active")
  }
}

// Login Form
document.getElementById("loginForm").addEventListener("submit", async (e) => {
  e.preventDefault()

  const email = document.getElementById("loginEmail").value
  const password = document.getElementById("loginPassword").value
  const errorDiv = document.getElementById("loginError")

  const result = await auth.login(email, password)

  if (result.success) {
    // Check if admin
    if (email === "moatsmabdeen118@gmail.com") {
      window.location.href = "moatsmabdeen2008@!@!/dashboard.html"
    } else {
      window.location.href = "profile.html"
    }
  } else {
    errorDiv.textContent = result.error
    errorDiv.classList.add("show")
  }
})

// Register Form
document.getElementById("registerForm").addEventListener("submit", async (e) => {
  e.preventDefault()

  const name = document.getElementById("registerName").value
  const email = document.getElementById("registerEmail").value
  const phone = document.getElementById("registerPhone").value
  const password = document.getElementById("registerPassword").value
  const confirmPassword = document.getElementById("registerConfirmPassword").value
  const errorDiv = document.getElementById("registerError")

  if (password !== confirmPassword) {
    errorDiv.textContent = "كلمات المرور غير متطابقة"
    errorDiv.classList.add("show")
    return
  }

  if (password.length < 6) {
    errorDiv.textContent = "كلمة المرور يجب أن تكون 6 أحرف على الأقل"
    errorDiv.classList.add("show")
    return
  }

  const result = await auth.register(name, email, phone, password)

  if (result.success) {
    alert("تم إنشاء الحساب بنجاح! يمكنك الآن تسجيل الدخول")
    showTab("login")
  } else {
    errorDiv.textContent = result.error
    errorDiv.classList.add("show")
  }
})
