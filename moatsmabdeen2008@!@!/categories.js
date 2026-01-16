// Categories Admin JavaScript

// Declare auth variable or import it from the correct module
const auth = { requireAdmin: () => true } // Placeholder for demonstration purposes

// Check admin auth
if (!auth.requireAdmin()) {
  // Redirects handled in requireAdmin
}

// Add Category Form
document.getElementById("addCategoryForm").addEventListener("submit", (e) => {
  e.preventDefault()

  const nameAr = document.getElementById("categoryNameAr").value
  const nameEn = document.getElementById("categoryNameEn").value
  const icon = document.getElementById("categoryIcon").value || "📦"
  const iconUrl = document.getElementById("categoryIconUrl").value

  const categories = getCategories()

  const newCategory = {
    id: categories.length > 0 ? Math.max(...categories.map((c) => c.id)) + 1 : 1,
    name: nameEn,
    name_ar: nameAr,
    icon: icon,
    icon_url: iconUrl,
    created_at: new Date().toISOString(),
  }

  categories.push(newCategory)
  localStorage.setItem("categories", JSON.stringify(categories))

  alert("تم إضافة القسم بنجاح!")
  document.getElementById("addCategoryForm").reset()
  loadCategories()
})

// Load Categories Table
function loadCategories() {
  const categories = getCategories()
  const tbody = document.getElementById("categoriesTable")
  const countSpan = document.getElementById("categoriesCount")

  countSpan.textContent = categories.length

  if (categories.length === 0) {
    tbody.innerHTML = '<tr><td colspan="6" style="text-align: center;">لا توجد أقسام</td></tr>'
    return
  }

  const ourProducts = getOurProducts()
  const userProducts = getUserProducts()

  tbody.innerHTML = categories
    .map((cat) => {
      const productCount = [...ourProducts, ...userProducts].filter((p) => p.category_id === cat.id).length

      return `
      <tr>
        <td>${cat.id}</td>
        <td style="font-size: 24px;">
          ${cat.icon_url ? `<img src="${cat.icon_url}" style="width: 32px; height: 32px; object-fit: contain;">` : cat.icon}
        </td>
        <td>${cat.name_ar}</td>
        <td>${cat.name}</td>
        <td>${productCount}</td>
        <td>
          <button class="btn-icon" onclick="editCategory(${cat.id})" title="تعديل">
            <i class="fas fa-edit" style="color: var(--orange);"></i>
          </button>
          <button class="btn-icon" onclick="deleteCategory(${cat.id})" title="حذف">
            <i class="fas fa-trash" style="color: red;"></i>
          </button>
        </td>
      </tr>
    `
    })
    .join("")
}

function editCategory(id) {
  const categories = getCategories()
  const category = categories.find((c) => c.id === id)

  if (!category) return

  const nameAr = prompt("اسم القسم بالعربية:", category.name_ar)
  if (!nameAr) return

  const nameEn = prompt("اسم القسم بالإنجليزية:", category.name)
  if (!nameEn) return

  const icon = prompt("الأيقونة:", category.icon)
  const iconUrl = prompt("رابط صورة الأيقونة:", category.icon_url || "")

  category.name_ar = nameAr
  category.name = nameEn
  category.icon = icon || category.icon
  category.icon_url = iconUrl

  localStorage.setItem("categories", JSON.stringify(categories))
  loadCategories()
  alert("تم تحديث القسم بنجاح!")
}

function deleteCategory(id) {
  if (!confirm("هل أنت متأكد من حذف هذا القسم؟")) return

  let categories = getCategories()
  categories = categories.filter((c) => c.id !== id)
  localStorage.setItem("categories", JSON.stringify(categories))
  loadCategories()
  alert("تم حذف القسم بنجاح!")
}

function getCategories() {
  return JSON.parse(localStorage.getItem("categories") || "[]")
}

function getOurProducts() {
  return JSON.parse(localStorage.getItem("ourProducts") || "[]")
}

function getUserProducts() {
  return JSON.parse(localStorage.getItem("userProducts") || "[]")
}

// Initialize
document.addEventListener("DOMContentLoaded", loadCategories)
