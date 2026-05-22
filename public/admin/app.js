const adminPasswordInput = document.getElementById("adminPassword");
const saveAdminPasswordBtn = document.getElementById("saveAdminPassword");
const logoutBtn = document.getElementById("logoutBtn");
const authMessage = document.getElementById("authMessage");
const refreshBtn = document.getElementById("refreshBtn");
const statusFilter = document.getElementById("statusFilter");
const metricLeads = document.getElementById("metricLeads");
const metricQuotes = document.getElementById("metricQuotes");
const metricConfirmed = document.getElementById("metricConfirmed");
const leadsTable = document.getElementById("leadsTable");
const leadCount = document.getElementById("leadCount");
const conversationBox = document.getElementById("conversationBox");
const selectedLeadLabel = document.getElementById("selectedLeadLabel");

adminPasswordInput.value = localStorage.getItem("hstAdminPassword") || "";

saveAdminPasswordBtn.addEventListener("click", async () => {
  const password = adminPasswordInput.value.trim();

  try {
    await fetch("/api/admin/auth/login", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ password })
    }).then(async (response) => {
      if (!response.ok) {
        throw new Error("Contrasena invalida.");
      }
    });

    localStorage.setItem("hstAdminPassword", password);
    authMessage.textContent = "Acceso concedido.";
    await loadDashboard();
  } catch (error) {
    authMessage.textContent = error.message;
  }
});

logoutBtn.addEventListener("click", () => {
  localStorage.removeItem("hstAdminPassword");
  adminPasswordInput.value = "";
  authMessage.textContent = "Acceso cerrado.";
  leadsTable.innerHTML = "<p class='muted'>Ingresa tu contrasena para ver leads.</p>";
  conversationBox.innerHTML = "Aqui veras el detalle del chat.";
  conversationBox.classList.add("empty");
});

refreshBtn.addEventListener("click", loadDashboard);
statusFilter.addEventListener("change", loadDashboard);

function getAdminPassword() {
  return localStorage.getItem("hstAdminPassword") || adminPasswordInput.value.trim();
}

async function adminFetch(url, options = {}) {
  const response = await fetch(url, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      "x-admin-password": getAdminPassword(),
      ...(options.headers || {})
    }
  });

  if (!response.ok) {
    const body = await response.json().catch(() => ({}));
    throw new Error(body.error || "No se pudo completar la accion.");
  }

  return response.json();
}

function formatMoney(value) {
  return Number(value || 0).toFixed(2);
}

function renderLeads(leads) {
  leadCount.textContent = `${leads.length} registros`;

  if (!leads.length) {
    leadsTable.innerHTML = "<p class='muted'>No hay leads para este filtro.</p>";
    return;
  }

  leadsTable.innerHTML = `
    <table>
      <thead>
        <tr>
          <th>Cliente</th>
          <th>Producto</th>
          <th>Total</th>
          <th>Estado</th>
          <th>Acciones</th>
        </tr>
      </thead>
      <tbody>
        ${leads
          .map(
            (lead) => `
              <tr>
                <td>
                  <strong>${lead.customer_name || "Sin nombre"}</strong><br />
                  <span class="muted">${lead.whatsapp_number}</span><br />
                  <span class="muted">${lead.city || "Sin ciudad"}</span>
                </td>
                <td>${lead.product_name || "Pendiente"}<br /><span class="muted">${lead.quantity_boxes || 0} cajas</span></td>
                <td>$${formatMoney(lead.quoted_total)}</td>
                <td><span class="status-pill">${lead.status}</span></td>
                <td>
                  <div class="row-actions">
                    <button data-phone="${lead.whatsapp_number}" class="view-btn secondary">Ver chat</button>
                    <button data-id="${lead.id}" class="done-btn">Atendido</button>
                  </div>
                </td>
              </tr>
            `
          )
          .join("")}
      </tbody>
    </table>
  `;

  leadsTable.querySelectorAll(".view-btn").forEach((button) => {
    button.addEventListener("click", () => loadConversation(button.dataset.phone));
  });

  leadsTable.querySelectorAll(".done-btn").forEach((button) => {
    button.addEventListener("click", async () => {
      await adminFetch(`/api/admin/leads/${button.dataset.id}/status`, {
        method: "PATCH",
        body: JSON.stringify({ status: "atendido" })
      });
      await loadDashboard();
    });
  });
}

async function loadConversation(phone) {
  const data = await adminFetch(`/api/admin/leads/${phone}/conversation`);
  selectedLeadLabel.textContent = phone;
  conversationBox.classList.remove("empty");
  conversationBox.innerHTML = data.conversation
    .map((item) => {
      const text = item.content?.text || JSON.stringify(item.content);
      return `<div class="bubble ${item.direction}">
        ${text}
        <small>${new Date(item.created_at).toLocaleString()}</small>
      </div>`;
    })
    .join("");
}

async function loadDashboard() {
  try {
    const data = await adminFetch(`/api/admin/dashboard?status=${statusFilter.value}`);
    metricLeads.textContent = data.metrics.leadsToday;
    metricQuotes.textContent = data.metrics.cotizados;
    metricConfirmed.textContent = data.metrics.confirmados;
    authMessage.textContent = "Sesion activa.";
    renderLeads(data.leads);
  } catch (error) {
    leadsTable.innerHTML = `<p class='muted'>${error.message}</p>`;
  }
}

if (getAdminPassword()) {
  loadDashboard();
} else {
  leadsTable.innerHTML = "<p class='muted'>Ingresa tu contrasena para ver leads.</p>";
}
