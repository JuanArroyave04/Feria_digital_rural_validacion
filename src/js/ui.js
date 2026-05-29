import Swal from 'sweetalert2';

export function mostrarExito(titulo, texto = '') {
  return Swal.fire({ icon: 'success', title: titulo, text: texto, confirmButtonColor: '#1f4f9f' });
}

export function mostrarError(titulo, texto = '') {
  return Swal.fire({ icon: 'error', title: titulo, text: texto, confirmButtonColor: '#1f4f9f' });
}

export function confirmarAccion(titulo, texto) {
  return Swal.fire({
    icon: 'warning',
    title: titulo,
    text: texto,
    showCancelButton: true,
    confirmButtonText: 'Si, continuar',
    cancelButtonText: 'Cancelar',
    confirmButtonColor: '#dc3545',
    cancelButtonColor: '#5f6b7a'
  });
}

export function escapeHtml(valor = '') {
  return String(valor)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#039;');
}

export function formatearFecha(fechaIso) {
  if (!fechaIso) return 'Sin fecha';
  const fecha = new Date(fechaIso);
  if (Number.isNaN(fecha.getTime())) return fechaIso;
  return fecha.toLocaleDateString('es-CO', { year: 'numeric', month: 'short', day: '2-digit' });
}

export function normalizarEstado(estado) {
  return String(estado || '').toLowerCase().replaceAll(' ', '-');
}

export function descargarArchivo(nombreArchivo, contenido, tipo = 'text/plain;charset=utf-8') {
  const blob = new Blob([contenido], { type: tipo });
  const url = URL.createObjectURL(blob);
  const enlace = document.createElement('a');
  enlace.href = url;
  enlace.download = nombreArchivo;
  document.body.appendChild(enlace);
  enlace.click();
  enlace.remove();
  URL.revokeObjectURL(url);
}
