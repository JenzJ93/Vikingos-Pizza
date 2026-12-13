/**
 * HU-01: Validación preventiva en formulario de entrega (Checkout)
 */
function validateCheckoutData({ name, phone, address, payment }) {
  const errors = { name: "", phone: "", address: "", payment: "" };
  const phoneRegex = /^3\d{9}$/;

  if (!name || name.trim().length < 3) {
    errors.name = "Ingresa tu nombre completo (mínimo 3 caracteres).";
  }
  if (!phoneRegex.test(String(phone || "").trim())) {
    errors.phone = "Ingresa un celular colombiano válido de 10 dígitos (ej: 3003163521).";
  }
  if (!address || address.trim().length < 8) {
    errors.address = "Ingresa una dirección válida (mínimo 8 caracteres).";
  }
  if (!payment) {
    errors.payment = "Selecciona un método de pago.";
  }

  return {
    isValid: !errors.name && !errors.phone && !errors.address && !errors.payment,
    errors
  };
}