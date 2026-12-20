exports.isValidObjectId = (value) => /^[0-9a-fA-F]{24}$/.test(String(value || ""));
exports.requiredText = (value, field) => {
  if (!String(value || "").trim()) throw Object.assign(new Error(`${field} is required`), { status: 400 });
  return String(value).trim();
};
exports.nonNegative = (value, field) => {
  const number = Number(value);
  if (!Number.isFinite(number) || number < 0) throw Object.assign(new Error(`${field} must be a non-negative number`), { status: 400 });
  return number;
};
