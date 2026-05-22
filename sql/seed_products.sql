insert into public.products (product_group, name, display_name, thickness_microns, color_label, color_code, price, units_per_box, active)
values
  ('nitrilo_4', 'Guantes nitrilo 4 um', 'Guantes nitrilo 4 um negro', 4.0, 'Negro', 'negro', 5.00, 100, true),
  ('nitrilo_4', 'Guantes nitrilo 4 um', 'Guantes nitrilo 4 um celeste', 4.0, 'Celeste', 'celeste', 4.67, 100, true),
  ('nitrilo_4', 'Guantes nitrilo 4 um', 'Guantes nitrilo 4 um rosado', 4.0, 'Rosado', 'rosado', 5.00, 100, true),
  ('nitrilo_4', 'Guantes nitrilo 4 um', 'Guantes nitrilo 4 um violeta', 4.0, 'Violeta', 'violeta', 5.00, 100, true),
  ('nitrilo_65', 'Guantes nitrilo 6.5 um', 'Guantes nitrilo 6.5 um negro', 6.5, 'Negro', 'negro', 6.99, 100, true),
  ('nitrilo_65', 'Guantes nitrilo 6.5 um', 'Guantes nitrilo 6.5 um celeste', 6.5, 'Celeste', 'celeste', 6.99, 100, true),
  ('nitrilo_85', 'Guantes nitrilo 8.5 um', 'Guantes nitrilo 8.5 um negro industrial', 8.5, 'Negro industrial', 'negro_industrial', 12.00, 100, true)
on conflict do nothing;
