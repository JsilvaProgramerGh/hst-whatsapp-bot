insert into public.leads (
  whatsapp_number,
  customer_name,
  city,
  customer_type,
  sector,
  product_name,
  product_group,
  quantity_boxes,
  color,
  size,
  quoted_subtotal,
  quoted_iva,
  quoted_total,
  status,
  current_step,
  metadata
)
values
  (
    '593999000111',
    'Clinica Demo Quito',
    'Quito',
    'consumo_negocio',
    'clinica_laboratorio',
    'Guantes nitrilo 4 um celeste',
    'nitrilo_4',
    25,
    'Celeste',
    'M',
    116.75,
    17.51,
    134.26,
    'cotizado',
    'quote_ready',
    '{"fuente":"seed_demo"}'::jsonb
  ),
  (
    '593999000222',
    'Tattoo Lab Norte',
    'Guayaquil',
    'distribuidor',
    'tattoo_estetica',
    'Guantes nitrilo 6.5 um negro',
    'nitrilo_65',
    40,
    'Negro',
    'L',
    279.60,
    41.94,
    321.54,
    'confirmado',
    'confirmed',
    '{"fuente":"seed_demo"}'::jsonb
  )
on conflict (whatsapp_number) do update
set
  customer_name = excluded.customer_name,
  city = excluded.city,
  customer_type = excluded.customer_type,
  sector = excluded.sector,
  product_name = excluded.product_name,
  product_group = excluded.product_group,
  quantity_boxes = excluded.quantity_boxes,
  color = excluded.color,
  size = excluded.size,
  quoted_subtotal = excluded.quoted_subtotal,
  quoted_iva = excluded.quoted_iva,
  quoted_total = excluded.quoted_total,
  status = excluded.status,
  current_step = excluded.current_step,
  metadata = excluded.metadata;

insert into public.conversation_messages (
  whatsapp_number,
  direction,
  message_type,
  content
)
values
  ('593999000111', 'inbound', 'text', '{"text":"Hola"}'::jsonb),
  ('593999000111', 'outbound', 'button', '{"text":"Hola. Bienvenido a HST Global Store."}'::jsonb),
  ('593999000111', 'outbound', 'quote', '{"text":"Cotizacion HST Global Store", "total":"134.26"}'::jsonb)
on conflict do nothing;
