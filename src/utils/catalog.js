const SECTOR_RECOMMENDATIONS = {
  clinica_laboratorio: {
    title: "Clinica / laboratorio",
    message:
      "Para clinicas y laboratorios solemos recomendar guantes de nitrilo celestes de 4 um o 6.5 um por su buena sensibilidad y presentacion profesional."
  },
  restaurante_alimentos: {
    title: "Restaurante / alimentos",
    message:
      "Para manipulacion de alimentos recomendamos guantes de nitrilo celestes de 4 um, comodos para rotacion diaria y excelente presentacion para cocina."
  },
  tattoo_estetica: {
    title: "Tattoo / estetica",
    message:
      "Para tattoo y estetica el producto mas solicitado es el guante de nitrilo negro, especialmente en 4 um o 6.5 um."
  },
  industrial_mecanica: {
    title: "Industrial / mecanica",
    message:
      "Para trabajo industrial recomendamos el guante de nitrilo negro industrial de 8.5 um por su mayor resistencia."
  },
  otro: {
    title: "Otro",
    message:
      "Cuentanos tu giro de negocio y te recomendamos la opcion mas conveniente segun uso, resistencia y presentacion."
  }
};

const PRODUCT_GROUPS = {
  nitrilo_4: {
    label: "Guantes nitrilo 4 um",
    listId: "product:nitrilo_4"
  },
  nitrilo_65: {
    label: "Guantes nitrilo 6.5 um",
    listId: "product:nitrilo_65"
  },
  nitrilo_85: {
    label: "Guantes nitrilo 8.5 um industrial",
    listId: "product:nitrilo_85"
  },
  mascarillas: {
    label: "Mascarillas",
    listId: "product:mascarillas"
  },
  batas_cofias: {
    label: "Batas / cofias",
    listId: "product:batas_cofias"
  }
};

function quoteFromProduct({ product, quantityBoxes }) {
  const subtotal = Number(product.price) * Number(quantityBoxes);
  const iva = subtotal * 0.15;
  const total = subtotal + iva;

  return {
    subtotal,
    iva,
    total
  };
}

module.exports = {
  PRODUCT_GROUPS,
  SECTOR_RECOMMENDATIONS,
  quoteFromProduct
};
