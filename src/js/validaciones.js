const nombreRegex = /^[A-Za-zÁÉÍÓÚáéíóúÑñÜü]+(?:\s+[A-Za-zÁÉÍÓÚáéíóúÑñÜü]+)+$/;
const correoRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const telefonoRegex = /^3\d{9}$/;
const textoPeligrosoRegex = /<script|javascript:|onerror=|onload=/i;

export function limpiarTexto(valor = '') {
  return String(valor).trim().replace(/\s+/g, ' ');
}

export function validarNombre(nombre) {
  return nombreRegex.test(limpiarTexto(nombre)) && limpiarTexto(nombre).length >= 5;
}

export function validarCorreo(correo) {
  return correoRegex.test(limpiarTexto(correo).toLowerCase());
}

export function validarTelefono(telefono) {
  return telefonoRegex.test(limpiarTexto(telefono));
}

export function validarTextoObligatorio(texto, minimo = 4) {
  const limpio = limpiarTexto(texto);
  return limpio.length >= minimo && !textoPeligrosoRegex.test(limpio);
}

export function validarComentario(comentario) {
  return validarTextoObligatorio(comentario, 10) && limpiarTexto(comentario).length <= 180;
}

export function obtenerDatosFormulario(form) {
  const datos = Object.fromEntries(new FormData(form).entries());
  for (const key of Object.keys(datos)) {
    if (typeof datos[key] === 'string') datos[key] = limpiarTexto(datos[key]);
  }
  return datos;
}

export function marcarFormulario(form, esValido) {
  form.classList.add('was-validated');
  if (!esValido) {
    const primerCampoInvalido = form.querySelector(':invalid, .is-invalid');
    primerCampoInvalido?.focus();
  }
}

export function marcarCampo(campo, valido) {
  if (!campo) return;
  campo.classList.toggle('is-invalid', !valido);
  campo.classList.toggle('is-valid', valido);
}
