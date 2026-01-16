// Partners Admin JavaScript

// Declare auth variable or import it
const auth = {
  requireAdmin: () => {
    // Implement admin check logic here
    return true // Placeholder for actual implementation
  },
}

// Check admin auth
if (!auth.requireAdmin()) {
  // Redirects handled in requireAdmin
}

// Add Partner Form
document.getElementById("addPartnerForm").addEventListener("submit", (e) => {
  e.preventDefault()

  const name = document.getElementById("partnerName").value
  const logo = document.getElementById("partnerLogo").value
  const description = document.getElementById("partnerDescription").value
  const phone = document.getElementById("partnerPhone").value
  const whatsapp = document.getElementById("partnerWhatsapp").value
  const facebook = document.getElementById("partnerFacebook").value
  const instagram = document.getElementById("partnerInstagram").value

  const partners = getPartners()

  const newPartner = {
    id: partners.length > 0 ? Math.max(...partners.map((p) => p.id)) + 1 : 1,
    name,
    logo_url: logo,
    description,
    phone,
    whatsapp,
    facebook,
    instagram,
    created_at: new Date().toISOString(),
  }

  partners.push(newPartner)
  savePartners(partners)

  alert("تم إضافة الشركة بنجاح!")
  document.getElementById("addPartnerForm").reset()
  loadPartnersTable()
})

// Load Partners Table
function loadPartnersTable() {
  const partners = getPartners()
  const tbody = document.getElementById("partnersTable")
  const countSpan = document.getElementById("partnersCount")

  countSpan.textContent = partners.length

  if (partners.length === 0) {
    tbody.innerHTML = '<tr><td colspan="6" style="text-align: center;">لا توجد شركات</td></tr>'
    return
  }

  const userProducts = getUserProducts()

  tbody.innerHTML = partners
    .map((partner) => {
      const productCount = userProducts.filter((p) => p.partner_id === partner.id).length

      return `
      <tr>
        <td>${partner.id}</td>
        <td>
          <img src="${partner.logo_url}" style="width: 50px; height: 50px; object-fit: contain; background: var(--light-gray); border-radius: 8px; padding: 5px;">
        </td>
        <td>${partner.name}</td>
        <td>${partner.phone || "-"}</td>
        <td>${productCount}</td>
        <td>
          <button class="btn-icon" onclick="viewPartnerProducts(${partner.id})" title="عرض المنتجات">
            <i class="fas fa-box-open" style="color: var(--green);"></i>
          </button>
          <button class="btn-icon" onclick="deletePartner(${partner.id})" title="حذف">
            <i class="fas fa-trash" style="color: red;"></i>
          </button>
        </td>
      </tr>
    `
    })
    .join("")
}

function viewPartnerProducts(partnerId) {
  window.location.href = `../partner-store.html?id=${partnerId}`
}

function deletePartner(id) {
  if (!confirm("هل أنت متأكد من حذف هذه الشركة؟ سيتم حذف جميع منتجاتها أيضاً.")) return

  let partners = getPartners()
  partners = partners.filter((p) => p.id !== id)
  savePartners(partners)

  // Also delete partner products
  let userProducts = getUserProducts()
  userProducts = userProducts.filter((p) => p.partner_id !== id)
  localStorage.setItem("userProducts", JSON.stringify(userProducts))

  loadPartnersTable()
  alert("تم حذف الشركة بنجاح!")
}

function getPartners() {
  return JSON.parse(localStorage.getItem("partners") || "[]")
}

function savePartners(partners) {
  localStorage.setItem("partners", JSON.stringify(partners))
}

function getUserProducts() {
  return JSON.parse(localStorage.getItem("userProducts") || "[]")
}

// Initialize
document.addEventListener("DOMContentLoaded", loadPartnersTable)
