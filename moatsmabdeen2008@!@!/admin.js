// Admin Dashboard Scripts

// Declare auth variable
const auth = {
  requireAdmin: () => {
    // Placeholder for admin authentication logic
    return true // Assume admin is authenticated for this example
  },
}

// Check admin auth
if (!auth.requireAdmin()) {
  // Redirects handled in requireAdmin
}

// Load Dashboard Stats
function loadDashboardStats() {
  const users = JSON.parse(localStorage.getItem("users") || "[]")
  const ourProducts = getOurProducts()
  const userProducts = getUserProducts()
  const partners = JSON.parse(localStorage.getItem("partners") || "[]")

  // Calculate total views
  const totalViews = [...ourProducts, ...userProducts].reduce((sum, p) => sum + (p.views || 0), 0)

  // Update stat cards
  document.getElementById("totalUsers").textContent = users.length
  document.getElementById("totalProducts").textContent = ourProducts.length
  document.getElementById("totalPartners").textContent = partners.length
  document.getElementById("totalViews").textContent = totalViews

  // Load recent users
  loadRecentUsers(users)

  // Load popular products
  loadPopularProducts(ourProducts, userProducts)
}

function loadRecentUsers(users) {
  const tbody = document.getElementById("recentUsers")
  const recent = users.slice(-5).reverse()

  if (recent.length === 0) {
    tbody.innerHTML = '<tr><td colspan="4" style="text-align: center;">لا يوجد مستخدمون</td></tr>'
    return
  }

  tbody.innerHTML = recent
    .map(
      (user) => `
        <tr>
            <td>${user.name}</td>
            <td>${user.email}</td>
            <td>${user.phone || "-"}</td>
            <td>${new Date(user.createdAt).toLocaleDateString("ar-JO")}</td>
        </tr>
    `,
    )
    .join("")
}

function loadPopularProducts(ourProducts, userProducts) {
  const tbody = document.getElementById("popularProducts")

  const allProducts = [
    ...ourProducts.map((p) => ({ ...p, type: "منتجاتنا" })),
    ...userProducts.map((p) => ({ ...p, type: "السوق الحر" })),
  ]

  const sorted = allProducts.sort((a, b) => (b.views || 0) - (a.views || 0)).slice(0, 10)

  if (sorted.length === 0) {
    tbody.innerHTML = '<tr><td colspan="4" style="text-align: center;">لا توجد منتجات</td></tr>'
    return
  }

  tbody.innerHTML = sorted
    .map(
      (product) => `
        <tr>
            <td>${product.name}</td>
            <td>${product.type}</td>
            <td><i class="fas fa-eye"></i> ${product.views || 0}</td>
            <td>${product.price} دينار</td>
        </tr>
    `,
    )
    .join("")
}

function getOurProducts() {
  return JSON.parse(localStorage.getItem("ourProducts") || "[]")
}

function getUserProducts() {
  return JSON.parse(localStorage.getItem("userProducts") || "[]")
}

// Initialize dashboard
document.addEventListener("DOMContentLoaded", loadDashboardStats)
