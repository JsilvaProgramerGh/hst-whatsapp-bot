const { env } = require("../config/env");
const { PRODUCT_GROUPS, SECTOR_RECOMMENDATIONS, quoteFromProduct } = require("../utils/catalog");
const { money, normalizeText, nowPlusMinutes } = require("../utils/format");
const { logger } = require("../utils/logger");

const HUMAN_KEYWORDS = ["asesor", "humano", "vendedor"];
const GREETING_KEYWORDS = ["hola", "buenas", "buenos dias", "buenas tardes", "buenas noches", "informacion"];

function normalizeIncomingMessage(message) {
  const text =
    message?.text?.body ||
    message?.interactive?.button_reply?.title ||
    message?.interactive?.list_reply?.title ||
    "";

  const selectionId = message?.interactive?.button_reply?.id || message?.interactive?.list_reply?.id || null;

  return {
    messageId: message.id,
    type: message.type,
    text: String(text || "").trim(),
    normalizedText: normalizeText(text),
    selectionId
  };
}

function welcomeText() {
  return [
    "Hola. Bienvenido a HST Global Store.",
    "Somos proveedores de insumos medicos en Ecuador.",
    "Buscas productos para distribuir o para consumo de tu negocio?"
  ].join("\n");
}

function createBotService({ leadRepository, whatsAppService }) {
  async function saveOutboundConversation(leadId, phone, messageType, content) {
    await leadRepository.logConversation({
      leadId,
      whatsappNumber: phone,
      direction: "outbound",
      messageType,
      content
    });
  }

  async function sendText(leadId, phone, body) {
    await whatsAppService.sendText(phone, body);
    await saveOutboundConversation(leadId, phone, "text", { text: body });
  }

  async function sendButtons(leadId, phone, body, buttons) {
    await whatsAppService.sendButtons(phone, body, buttons);
    await saveOutboundConversation(leadId, phone, "button", { text: body, buttons });
  }

  async function sendList(leadId, phone, body, buttonText, sections) {
    await whatsAppService.sendList(phone, body, buttonText, sections);
    await saveOutboundConversation(leadId, phone, "list", { text: body, buttonText, sections });
  }

  async function sendMainMenu(leadId, phone) {
    await sendButtons(
      leadId,
      phone,
      "Hola. Bienvenido a HST Global Store.\nSomos proveedores de insumos medicos en Ecuador.\nBuscas productos para distribuir o para consumo de tu negocio?",
      [
        { id: "menu:distribuir", title: "Distribuir" },
        { id: "menu:negocio", title: "Mi negocio" },
        { id: "menu:catalogo", title: "Ver catalogo" }
      ]
    );
  }

  async function sendCatalog(leadId, phone, products) {
    const lines = products.map((product) => `- ${product.display_name}: $${money(product.price)} + IVA`);
    await sendText(
      leadId,
      phone,
      `Catalogo base HST Global Store\n\n${lines.join("\n")}\n\nCada caja contiene 100 unidades.`
    );
    await sendMainMenu(leadId, phone);
  }

  async function sendDistributorProductList(leadId, phone) {
    await sendList(leadId, phone, "Perfecto. Que producto deseas cotizar al por mayor?", "Ver opciones", [
      {
        title: "Insumos disponibles",
        rows: [
          { id: PRODUCT_GROUPS.nitrilo_4.listId, title: PRODUCT_GROUPS.nitrilo_4.label, description: "Desde $4.67 por caja + IVA" },
          { id: PRODUCT_GROUPS.nitrilo_65.listId, title: PRODUCT_GROUPS.nitrilo_65.label, description: "Desde $6.99 por caja + IVA" },
          { id: PRODUCT_GROUPS.nitrilo_85.listId, title: PRODUCT_GROUPS.nitrilo_85.label, description: "Uso industrial" },
          { id: PRODUCT_GROUPS.mascarillas.listId, title: PRODUCT_GROUPS.mascarillas.label, description: "Cotizacion con asesor" },
          { id: "human:advisor", title: "Hablar con asesor", description: "Atencion comercial personalizada" }
        ]
      },
      {
        title: "Mas opciones",
        rows: [{ id: PRODUCT_GROUPS.batas_cofias.listId, title: PRODUCT_GROUPS.batas_cofias.label, description: "Cotizacion con asesor" }]
      }
    ]);
  }

  async function sendSectorList(leadId, phone) {
    await sendList(leadId, phone, "Cuentame un poco de tu negocio para recomendarte la opcion adecuada.", "Elegir sector", [
      {
        title: "Sectores",
        rows: [
          { id: "sector:clinica_laboratorio", title: "Clinica / laboratorio", description: "Uso medico y diagnostico" },
          { id: "sector:restaurante_alimentos", title: "Restaurante / alimentos", description: "Manipulacion segura" },
          { id: "sector:tattoo_estetica", title: "Tattoo / estetica", description: "Imagen profesional y precision" },
          { id: "sector:industrial_mecanica", title: "Industrial / mecanica", description: "Mayor resistencia" },
          { id: "sector:otro", title: "Otro", description: "Te orientamos segun tu actividad" }
        ]
      }
    ]);
  }

  async function sendColorList(leadId, phone, products) {
    await sendList(leadId, phone, "Perfecto. Ahora elige el color que te interesa.", "Elegir color", [
      {
        title: "Colores disponibles",
        rows: products.map((product) => ({
          id: `color:${product.id}`,
          title: product.color_label,
          description: `${product.display_name} - $${money(product.price)} + IVA`
        }))
      }
    ]);
  }

  async function startHumanHandoff(lead, phone) {
    const handoffUntil = nowPlusMinutes(env.HUMAN_HANDOFF_MINUTES);

    await leadRepository.upsertLead({
      whatsappNumber: phone,
      customerName: lead?.customer_name,
      city: lead?.city,
      customerType: lead?.customer_type,
      sector: lead?.sector,
      productId: lead?.product_id,
      productName: lead?.product_name,
      productGroup: lead?.product_group,
      quantityBoxes: lead?.quantity_boxes,
      color: lead?.color,
      size: lead?.size,
      quotedSubtotal: lead?.quoted_subtotal,
      quotedIva: lead?.quoted_iva,
      quotedTotal: lead?.quoted_total,
      status: "asesor",
      handoffHumano: true,
      handoffUntil,
      currentStep: lead?.current_step || "main_menu",
      metadata: lead?.metadata || {}
    });

    await sendText(lead?.id || null, phone, "Perfecto. Un asesor de HST te atendera enseguida.");
  }

  async function saveInboundConversation(lead, phone, incoming) {
    await leadRepository.logConversation({
      leadId: lead?.id,
      whatsappNumber: phone,
      direction: "inbound",
      messageId: incoming.messageId,
      messageType: incoming.type,
      content: {
        text: incoming.text,
        selectionId: incoming.selectionId
      }
    });
  }

  async function handleCatalogSelection(lead, phone, productGroup) {
    if (productGroup === "mascarillas" || productGroup === "batas_cofias") {
      await sendText(
        lead?.id || null,
        phone,
        "Para ese producto manejamos cotizacion personalizada segun gramaje, presentacion y volumen. Te paso con un asesor para darte el mejor precio."
      );
      await startHumanHandoff(lead, phone);
      return;
    }

    const products = await leadRepository.findProductsByGroup(productGroup);

    await leadRepository.upsertLead({
      whatsappNumber: phone,
      customerType: "distribuidor",
      productGroup,
      currentStep: "distribute_color",
      status: "nuevo",
      metadata: {
        ...(lead?.metadata || {})
      }
    });

    await sendText(lead?.id || null, phone, "Cada caja contiene 100 unidades.");
    await sendColorList(lead?.id || null, phone, products);
  }

  async function handleQuantityStep(lead, phone, incoming) {
    const quantityBoxes = Number.parseInt(incoming.text, 10);

    if (!Number.isInteger(quantityBoxes) || quantityBoxes <= 0) {
      await sendText(lead.id, phone, "Por favor indicame una cantidad valida en numero de cajas. Ejemplo: 25");
      return;
    }

    await leadRepository.upsertLead({
      whatsappNumber: phone,
      customerName: lead.customer_name,
      city: lead.city,
      customerType: lead.customer_type,
      sector: lead.sector,
      productId: lead.product_id,
      productName: lead.product_name,
      productGroup: lead.product_group,
      quantityBoxes,
      color: lead.color,
      size: lead.size,
      status: "nuevo",
      currentStep: "distribute_size",
      metadata: lead.metadata || {}
    });

    await sendButtons(lead.id, phone, "Perfecto. Que talla necesitas?", [
      { id: "size:XS", title: "XS" },
      { id: "size:S", title: "S" },
      { id: "size:M", title: "M" }
    ]);
    await sendButtons(lead.id, phone, "Si no ves tu talla aqui, tambien puedes elegir una de estas.", [
      { id: "size:L", title: "L" },
      { id: "size:XL", title: "XL" },
      { id: "human:advisor", title: "Asesor" }
    ]);
  }

  async function sendQuote(lead, phone) {
    const product = await leadRepository.findProductById(lead.product_id);
    const quote = quoteFromProduct({ product, quantityBoxes: lead.quantity_boxes });

    const updatedLead = await leadRepository.upsertLead({
      whatsappNumber: phone,
      customerName: lead.customer_name,
      city: lead.city,
      customerType: lead.customer_type,
      sector: lead.sector,
      productId: lead.product_id,
      productName: product.display_name,
      productGroup: lead.product_group,
      quantityBoxes: lead.quantity_boxes,
      color: lead.color,
      size: lead.size,
      quotedSubtotal: quote.subtotal,
      quotedIva: quote.iva,
      quotedTotal: quote.total,
      status: "cotizado",
      currentStep: "quote_ready",
      metadata: lead.metadata || {}
    });

    const text = [
      "Cotizacion HST Global Store",
      "",
      `Producto: ${product.display_name}`,
      `Cantidad: ${lead.quantity_boxes} cajas`,
      "Contenido: 100 unidades por caja",
      `Subtotal: $${money(quote.subtotal)}`,
      `IVA 15%: $${money(quote.iva)}`,
      `Total: $${money(quote.total)}`,
      "",
      "Deseas confirmar el pedido o hablar con un asesor?"
    ].join("\n");

    await sendButtons(updatedLead.id, phone, text, [
      { id: "quote:confirm", title: "Confirmar" },
      { id: "human:advisor", title: "Asesor" },
      { id: "quote:change_qty", title: "Cantidad" }
    ]);
  }

  async function handleConversation(phone, incoming, profileName) {
    logger.info("incoming_message_received", {
      phone,
      messageId: incoming.messageId,
      type: incoming.type,
      text: incoming.text,
      selectionId: incoming.selectionId
    });

    const existingLead = await leadRepository.findLeadByPhone(phone);
    await saveInboundConversation(existingLead, phone, incoming);

    const currentLead =
      existingLead ||
      (await leadRepository.upsertLead({
        whatsappNumber: phone,
        customerName: profileName || null,
        status: "nuevo",
        currentStep: "main_menu",
        metadata: {}
      }));

    if (currentLead.handoff_humano && currentLead.handoff_until && new Date(currentLead.handoff_until) > new Date()) {
      logger.info("conversation_in_handoff", { phone });
      return;
    }

    if (HUMAN_KEYWORDS.some((keyword) => incoming.normalizedText.includes(keyword)) || incoming.selectionId === "human:advisor") {
      await startHumanHandoff(currentLead, phone);
      return;
    }

    if (!incoming.selectionId && GREETING_KEYWORDS.includes(incoming.normalizedText)) {
      await sendMainMenu(currentLead.id, phone);
      return;
    }

    const selection = incoming.selectionId || incoming.normalizedText;

    if (selection === "menu:catalogo" || incoming.normalizedText === "ver catalogo") {
      const products = await leadRepository.listActiveProducts();
      await sendCatalog(currentLead.id, phone, products);
      return;
    }

    if (selection === "menu:distribuir" || incoming.normalizedText === "distribuir") {
      await leadRepository.upsertLead({
        whatsappNumber: phone,
        customerName: currentLead.customer_name,
        status: "nuevo",
        customerType: "distribuidor",
        currentStep: "distribute_product",
        metadata: currentLead.metadata || {}
      });
      await sendDistributorProductList(currentLead.id, phone);
      return;
    }

    if (selection === "menu:negocio" || incoming.normalizedText.includes("negocio")) {
      await leadRepository.upsertLead({
        whatsappNumber: phone,
        customerName: currentLead.customer_name,
        status: "nuevo",
        customerType: "consumo_negocio",
        currentStep: "business_sector",
        metadata: currentLead.metadata || {}
      });
      await sendSectorList(currentLead.id, phone);
      return;
    }

    if (selection.startsWith("product:")) {
      await handleCatalogSelection(currentLead, phone, selection.replace("product:", ""));
      return;
    }

    if (selection.startsWith("sector:")) {
      const sector = selection.replace("sector:", "");
      const recommendation = SECTOR_RECOMMENDATIONS[sector];

      await leadRepository.upsertLead({
        whatsappNumber: phone,
        customerName: currentLead.customer_name,
        status: "nuevo",
        customerType: "consumo_negocio",
        sector,
        currentStep: "business_recommendation",
        metadata: currentLead.metadata || {}
      });

      await sendButtons(currentLead.id, phone, `${recommendation.message}\n\nQuieres que te ayude a cotizar ahora?`, [
        { id: "menu:distribuir", title: "Cotizar" },
        { id: "menu:catalogo", title: "Catalogo" },
        { id: "human:advisor", title: "Asesor" }
      ]);
      return;
    }

    const freshLead = await leadRepository.findLeadByPhone(phone);

    if (freshLead.current_step === "main_menu") {
      await sendMainMenu(freshLead.id, phone);
      return;
    }

    if (freshLead.current_step === "distribute_color" && selection.startsWith("color:")) {
      const productId = selection.replace("color:", "");
      const product = await leadRepository.findProductById(productId);

      await leadRepository.upsertLead({
        whatsappNumber: phone,
        customerName: freshLead.customer_name,
        city: freshLead.city,
        customerType: "distribuidor",
        productId: product.id,
        productName: product.display_name,
        productGroup: product.product_group,
        color: product.color_label,
        status: "nuevo",
        currentStep: "distribute_city",
        metadata: freshLead.metadata || {}
      });

      await sendText(freshLead.id, phone, `Excelente eleccion: ${product.display_name}.\n\nEn que ciudad te encuentras?`);
      return;
    }

    if (freshLead.current_step === "distribute_city") {
      await leadRepository.upsertLead({
        whatsappNumber: phone,
        customerName: freshLead.customer_name,
        city: incoming.text,
        customerType: freshLead.customer_type,
        productId: freshLead.product_id,
        productName: freshLead.product_name,
        productGroup: freshLead.product_group,
        color: freshLead.color,
        status: "nuevo",
        currentStep: "distribute_quantity",
        metadata: freshLead.metadata || {}
      });

      await sendText(freshLead.id, phone, "Perfecto. Cuantas cajas necesitas?\n\nRecuerda: cada caja contiene 100 unidades.");
      return;
    }

    if (freshLead.current_step === "distribute_quantity") {
      await handleQuantityStep(freshLead, phone, incoming);
      return;
    }

    if (freshLead.current_step === "distribute_size" && selection.startsWith("size:")) {
      await leadRepository.upsertLead({
        whatsappNumber: phone,
        customerName: freshLead.customer_name,
        city: freshLead.city,
        customerType: freshLead.customer_type,
        productId: freshLead.product_id,
        productName: freshLead.product_name,
        productGroup: freshLead.product_group,
        quantityBoxes: freshLead.quantity_boxes,
        color: freshLead.color,
        size: selection.replace("size:", ""),
        status: "nuevo",
        currentStep: "distribute_name",
        metadata: freshLead.metadata || {}
      });
      await sendText(freshLead.id, phone, "Gracias. Para cerrar la cotizacion, indicame tu nombre o el de tu empresa.");
      return;
    }

    if (freshLead.current_step === "distribute_name") {
      const updatedLead = await leadRepository.upsertLead({
        whatsappNumber: phone,
        customerName: incoming.text,
        city: freshLead.city,
        customerType: freshLead.customer_type,
        productId: freshLead.product_id,
        productName: freshLead.product_name,
        productGroup: freshLead.product_group,
        quantityBoxes: freshLead.quantity_boxes,
        color: freshLead.color,
        size: freshLead.size,
        status: "nuevo",
        currentStep: "quote_ready",
        metadata: freshLead.metadata || {}
      });

      await sendQuote(updatedLead, phone);
      return;
    }

    if (selection === "quote:change_qty") {
      await leadRepository.upsertLead({
        whatsappNumber: phone,
        customerName: freshLead.customer_name,
        city: freshLead.city,
        customerType: freshLead.customer_type,
        productId: freshLead.product_id,
        productName: freshLead.product_name,
        productGroup: freshLead.product_group,
        color: freshLead.color,
        size: freshLead.size,
        status: "nuevo",
        currentStep: "distribute_quantity",
        metadata: freshLead.metadata || {}
      });

      await sendText(freshLead.id, phone, "Claro, dime la nueva cantidad de cajas para recalcular la cotizacion.");
      return;
    }

    if (selection === "quote:confirm") {
      await leadRepository.upsertLead({
        whatsappNumber: phone,
        customerName: freshLead.customer_name,
        city: freshLead.city,
        customerType: freshLead.customer_type,
        sector: freshLead.sector,
        productId: freshLead.product_id,
        productName: freshLead.product_name,
        productGroup: freshLead.product_group,
        quantityBoxes: freshLead.quantity_boxes,
        color: freshLead.color,
        size: freshLead.size,
        quotedSubtotal: freshLead.quoted_subtotal,
        quotedIva: freshLead.quoted_iva,
        quotedTotal: freshLead.quoted_total,
        status: "confirmado",
        currentStep: "confirmed",
        metadata: freshLead.metadata || {}
      });

      await sendText(
        freshLead.id,
        phone,
        "Excelente. Tu pedido quedo preconfirmado y un asesor de HST Global Store te contactara para coordinar pago, stock y despacho."
      );
      return;
    }

    await sendMainMenu(freshLead.id, phone);
  }

  return {
    welcomeText,
    normalizeIncomingMessage,
    async processWebhook(body) {
      const changes = body?.entry?.[0]?.changes?.[0]?.value;
      const message = changes?.messages?.[0];
      const contact = changes?.contacts?.[0];

      if (!message?.id || !message?.from) {
        logger.warn("payload_no_actionable", { reason: "message id or from missing" });
        return;
      }

      const phone = message.from;
      const incoming = normalizeIncomingMessage(message);

      if (await leadRepository.isMessageProcessed(incoming.messageId)) {
        logger.info("duplicate_message_ignored", { messageId: incoming.messageId, phone });
        return;
      }

      await leadRepository.markMessageProcessed(incoming.messageId, phone);
      await handleConversation(phone, incoming, contact?.profile?.name || null);
    }
  };
}

module.exports = {
  createBotService
};
