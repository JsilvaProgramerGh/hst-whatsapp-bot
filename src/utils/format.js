function money(value) {
  return Number(value || 0).toFixed(2);
}

function normalizeText(value) {
  return String(value || "")
    .trim()
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

function nowPlusMinutes(minutes) {
  const date = new Date();
  date.setMinutes(date.getMinutes() + minutes);
  return date.toISOString();
}

module.exports = {
  money,
  normalizeText,
  nowPlusMinutes
};
