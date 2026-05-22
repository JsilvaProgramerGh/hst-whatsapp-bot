const { logger } = require("../utils/logger");

function mapLeadPayload(payload) {
  return {
    whatsapp_number: payload.whatsappNumber,
    customer_name: payload.customerName || null,
    city: payload.city || null,
    customer_type: payload.customerType || null,
    sector: payload.sector || null,
    product_id: payload.productId || null,
    product_name: payload.productName || null,
    product_group: payload.productGroup || null,
    quantity_boxes: payload.quantityBoxes || null,
    color: payload.color || null,
    size: payload.size || null,
    quoted_subtotal: payload.quotedSubtotal ?? null,
    quoted_iva: payload.quotedIva ?? null,
    quoted_total: payload.quotedTotal ?? null,
    status: payload.status || "nuevo",
    handoff_humano: payload.handoffHumano ?? false,
    handoff_until: payload.handoffUntil || null,
    current_step: payload.currentStep || "main_menu",
    metadata: payload.metadata || {},
    last_message_at: payload.lastMessageAt || new Date().toISOString()
  };
}

function createLeadRepository({ supabase }) {
  return {
    async findLeadByPhone(whatsappNumber) {
      const { data, error } = await supabase
        .from("leads")
        .select("*")
        .eq("whatsapp_number", whatsappNumber)
        .order("created_at", { ascending: false })
        .limit(1)
        .maybeSingle();

      if (error) throw error;
      return data;
    },

    async upsertLead(payload) {
      const existing = await this.findLeadByPhone(payload.whatsappNumber);
      const row = mapLeadPayload(payload);

      if (!existing) {
        const { data, error } = await supabase.from("leads").insert(row).select("*").single();
        if (error) throw error;
        logger.info("supabase_lead_inserted", {
          whatsappNumber: payload.whatsappNumber,
          status: row.status
        });
        return data;
      }

      const merged = {
        ...existing,
        ...row,
        metadata: {
          ...(existing.metadata || {}),
          ...(row.metadata || {})
        }
      };

      const { data, error } = await supabase
        .from("leads")
        .update(merged)
        .eq("id", existing.id)
        .select("*")
        .single();

      if (error) throw error;
      logger.info("supabase_lead_updated", {
        whatsappNumber: payload.whatsappNumber,
        status: merged.status,
        currentStep: merged.current_step
      });
      return data;
    },

    async logConversation(payload) {
      const row = {
        lead_id: payload.leadId || null,
        whatsapp_number: payload.whatsappNumber,
        direction: payload.direction,
        message_id: payload.messageId || null,
        message_type: payload.messageType,
        content: payload.content || {}
      };

      const { error } = await supabase.from("conversation_messages").insert(row);
      if (error && error.code !== "23505") throw error;
      logger.info("supabase_conversation_logged", {
        whatsappNumber: payload.whatsappNumber,
        direction: payload.direction,
        messageType: payload.messageType
      });
    },

    async isMessageProcessed(messageId) {
      const { data, error } = await supabase
        .from("processed_messages")
        .select("message_id")
        .eq("message_id", messageId)
        .maybeSingle();

      if (error) throw error;
      return Boolean(data);
    },

    async markMessageProcessed(messageId, whatsappNumber) {
      const { error } = await supabase.from("processed_messages").insert({
        message_id: messageId,
        whatsapp_number: whatsappNumber
      });

      if (error && error.code !== "23505") throw error;
      logger.info("message_marked_processed", {
        messageId,
        whatsappNumber
      });
    },

    async findProductsByGroup(productGroup) {
      const { data, error } = await supabase
        .from("products")
        .select("*")
        .eq("product_group", productGroup)
        .eq("active", true)
        .order("price", { ascending: true });

      if (error) throw error;
      return data || [];
    },

    async findProductById(productId) {
      const { data, error } = await supabase.from("products").select("*").eq("id", productId).maybeSingle();
      if (error) throw error;
      return data;
    },

    async listActiveProducts() {
      const { data, error } = await supabase
        .from("products")
        .select("*")
        .eq("active", true)
        .order("product_group", { ascending: true })
        .order("price", { ascending: true });

      if (error) throw error;
      return data || [];
    },

    async getLeadMetrics() {
      const today = new Date();
      today.setHours(0, 0, 0, 0);

      const { data, error } = await supabase.from("leads").select("*").gte("created_at", today.toISOString());
      if (error) throw error;

      return {
        leadsToday: data.length,
        cotizados: data.filter((lead) => lead.status === "cotizado").length,
        confirmados: data.filter((lead) => lead.status === "confirmado").length
      };
    },

    async listLeads({ status }) {
      let query = supabase.from("leads").select("*").order("updated_at", { ascending: false });

      if (status && status !== "todos") {
        query = query.eq("status", status);
      }

      const { data, error } = await query;
      if (error) throw error;
      return data || [];
    },

    async getConversationByPhone(whatsappNumber) {
      const { data, error } = await supabase
        .from("conversation_messages")
        .select("*")
        .eq("whatsapp_number", whatsappNumber)
        .order("created_at", { ascending: true });

      if (error) throw error;
      return data || [];
    },

    async updateLeadStatus(id, status) {
      const { data, error } = await supabase
        .from("leads")
        .update({ status })
        .eq("id", id)
        .select("*")
        .single();

      if (error) throw error;
      return data;
    }
  };
}

module.exports = {
  createLeadRepository
};
