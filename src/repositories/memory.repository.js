const crypto = require("crypto");
const { DEMO_PRODUCTS } = require("../constants/demo-data");

function createMemoryLeadRepository() {
  const leads = new Map();
  const messages = [];
  const processed = new Set();
  const products = DEMO_PRODUCTS.map((product) => ({
    id: crypto.randomUUID(),
    created_at: new Date().toISOString(),
    ...product
  }));

  function clone(value) {
    return JSON.parse(JSON.stringify(value));
  }

  return {
    async findLeadByPhone(whatsappNumber) {
      return clone(leads.get(whatsappNumber) || null);
    },

    async upsertLead(payload) {
      const existing = leads.get(payload.whatsappNumber);
      const now = new Date().toISOString();
      const nextLead = {
        id: existing?.id || crypto.randomUUID(),
        whatsapp_number: payload.whatsappNumber,
        customer_name: payload.customerName || existing?.customer_name || null,
        city: payload.city ?? existing?.city ?? null,
        customer_type: payload.customerType ?? existing?.customer_type ?? null,
        sector: payload.sector ?? existing?.sector ?? null,
        product_id: payload.productId ?? existing?.product_id ?? null,
        product_name: payload.productName ?? existing?.product_name ?? null,
        product_group: payload.productGroup ?? existing?.product_group ?? null,
        quantity_boxes: payload.quantityBoxes ?? existing?.quantity_boxes ?? null,
        color: payload.color ?? existing?.color ?? null,
        size: payload.size ?? existing?.size ?? null,
        quoted_subtotal: payload.quotedSubtotal ?? existing?.quoted_subtotal ?? null,
        quoted_iva: payload.quotedIva ?? existing?.quoted_iva ?? null,
        quoted_total: payload.quotedTotal ?? existing?.quoted_total ?? null,
        status: payload.status || existing?.status || "nuevo",
        handoff_humano: payload.handoffHumano ?? existing?.handoff_humano ?? false,
        handoff_until: payload.handoffUntil ?? existing?.handoff_until ?? null,
        current_step: payload.currentStep || existing?.current_step || "main_menu",
        metadata: {
          ...(existing?.metadata || {}),
          ...(payload.metadata || {})
        },
        last_message_at: payload.lastMessageAt || now,
        created_at: existing?.created_at || now,
        updated_at: now
      };

      leads.set(payload.whatsappNumber, nextLead);
      return clone(nextLead);
    },

    async logConversation(payload) {
      messages.push({
        id: crypto.randomUUID(),
        lead_id: payload.leadId || null,
        whatsapp_number: payload.whatsappNumber,
        direction: payload.direction,
        message_id: payload.messageId || null,
        message_type: payload.messageType,
        content: payload.content || {},
        created_at: new Date().toISOString()
      });
    },

    async isMessageProcessed(messageId) {
      return processed.has(messageId);
    },

    async markMessageProcessed(messageId) {
      processed.add(messageId);
    },

    async findProductsByGroup(productGroup) {
      return clone(products.filter((product) => product.product_group === productGroup && product.active));
    },

    async findProductById(productId) {
      return clone(products.find((product) => product.id === productId) || null);
    },

    async listActiveProducts() {
      return clone(products.filter((product) => product.active));
    },

    async getLeadMetrics() {
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      const allLeads = [...leads.values()];
      const todayLeads = allLeads.filter((lead) => new Date(lead.created_at) >= today);

      return {
        leadsToday: todayLeads.length,
        cotizados: allLeads.filter((lead) => lead.status === "cotizado").length,
        confirmados: allLeads.filter((lead) => lead.status === "confirmado").length
      };
    },

    async listLeads({ status }) {
      const allLeads = [...leads.values()].sort((a, b) => new Date(b.updated_at) - new Date(a.updated_at));
      const filtered = status && status !== "todos" ? allLeads.filter((lead) => lead.status === status) : allLeads;
      return clone(filtered);
    },

    async getConversationByPhone(whatsappNumber) {
      return clone(messages.filter((message) => message.whatsapp_number === whatsappNumber));
    },

    async updateLeadStatus(id, status) {
      const found = [...leads.values()].find((lead) => lead.id === id);
      if (!found) {
        throw new Error("Lead no encontrado.");
      }

      found.status = status;
      found.updated_at = new Date().toISOString();
      leads.set(found.whatsapp_number, found);
      return clone(found);
    }
  };
}

module.exports = {
  createMemoryLeadRepository
};
