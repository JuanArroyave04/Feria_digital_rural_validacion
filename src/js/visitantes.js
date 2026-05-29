import { ENDPOINTS } from './config.js';
import { getData, postData, putData, deleteData } from './api.js';
import {
  validarNombre,
  validarCorreo,
  validarTelefono,
  validarTextoObligatorio,
  validarComentario,
  obtenerDatosFormulario,
  marcarFormulario,
  marcarCampo
} from './validaciones.js';
import { mostrarExito, mostrarError, confirmarAccion, escapeHtml, formatearFecha, descargarArchivo } from './ui.js';
import { actualizarDashboard } from './dashboard.js';

const tabla = document.querySelector('#visitantesTabla');
const form = document.querySelector('#visitanteForm');
const idInput = document.querySelector('#visitanteId');
const recargarBtn = document.querySelector('#recargarVisitantes');
const limpiarBtn = document.querySelector('#limpiarVisitante');
const buscarInput = document.querySelector('#buscarVisitante');
const filtroInteres = document.querySelector('#filtroInteres');
const exportarJsonBtn = document.querySelector('#exportarJson');
const exportarCsvBtn = document.querySelector('#exportarCsv');
const comentarioInput = document.querySelector('#comentario');
const contadorComentario = document.querySelector('#contadorComentario');
const submitBtn = document.querySelector('#submitVisitante');

let visitantes = [];

export async function cargarVisitantes() {
  visitantes = await getData(ENDPOINTS.visitantes);
  renderVisitantes();
  return visitantes;
}

function visitantesFiltrados() {
  const termino = buscarInput.value.trim().toLowerCase();
  const interes = filtroInteres.value;
  return visitantes.filter((visitante) => {
    const coincideInteres = interes === 'todos' || visitante.interes === interes;
    const textoBusqueda = [visitante.nombre, visitante.correo, visitante.telefono, visitante.municipio, visitante.interes]
      .filter(Boolean)
      .join(' ')
      .toLowerCase();
    return coincideInteres && textoBusqueda.includes(termino);
  });
}

function renderVisitantes() {
  const datos = visitantesFiltrados();
  if (!datos.length) {
    tabla.innerHTML = '<tr><td colspan="5" class="text-center text-muted py-4">No hay visitantes para los filtros actuales.</td></tr>';
    return;
  }

  tabla.innerHTML = datos.map((visitante) => `
    <tr>
      <td>
        <strong>${escapeHtml(visitante.nombre)}</strong>
        <div class="small text-muted">${escapeHtml(formatearFecha(visitante.fechaRegistro))}</div>
      </td>
      <td>
        <div>${escapeHtml(visitante.correo)}</div>
        <div class="small text-muted">${escapeHtml(visitante.telefono)}</div>
      </td>
      <td>${escapeHtml(visitante.municipio || 'Sin dato')}</td>
      <td><span class="badge rounded-pill text-bg-light border">${escapeHtml(visitante.interes)}</span></td>
      <td>
        <div class="d-flex flex-wrap gap-1">
          <button class="btn btn-sm btn-outline-primary editar-visitante" type="button" data-id="${visitante.id}">Editar</button>
          <button class="btn btn-sm btn-outline-danger eliminar-visitante" type="button" data-id="${visitante.id}">Eliminar</button>
        </div>
      </td>
    </tr>
  `).join('');
}

function resetFormulario() {
  form.reset();
  idInput.value = '';
  form.classList.remove('was-validated');
  form.querySelectorAll('.is-valid, .is-invalid').forEach((campo) => campo.classList.remove('is-valid', 'is-invalid'));
  submitBtn.innerHTML = '<i class="bi bi-save me-2" aria-hidden="true"></i>Guardar visitante';
  actualizarContadorComentario();
}

function actualizarContadorComentario() {
  contadorComentario.textContent = `${comentarioInput.value.length}/180`;
}

function validarVisitante(datos) {
  const campos = {
    nombre: validarNombre(datos.nombre),
    correo: validarCorreo(datos.correo),
    telefono: validarTelefono(datos.telefono),
    municipio: validarTextoObligatorio(datos.municipio, 3),
    interes: Boolean(datos.interes),
    comentario: validarComentario(datos.comentario),
    consentimiento: form.consentimiento.checked
  };

  marcarCampo(form.nombre, campos.nombre);
  marcarCampo(form.correo, campos.correo);
  marcarCampo(form.telefono, campos.telefono);
  marcarCampo(form.municipio, campos.municipio);
  marcarCampo(form.interes, campos.interes);
  marcarCampo(form.comentario, campos.comentario);
  marcarCampo(form.consentimiento, campos.consentimiento);

  return Object.values(campos).every(Boolean);
}

function existeDuplicado(datos) {
  const idActual = idInput.value ? Number(idInput.value) : null;
  const correo = datos.correo.toLowerCase();
  return visitantes.find((visitante) => {
    if (idActual && Number(visitante.id) === idActual) return false;
    return visitante.correo.toLowerCase() === correo || visitante.telefono === datos.telefono;
  });
}

function llenarFormulario(visitante) {
  idInput.value = visitante.id;
  form.nombre.value = visitante.nombre || '';
  form.correo.value = visitante.correo || '';
  form.telefono.value = visitante.telefono || '';
  form.municipio.value = visitante.municipio || '';
  form.interes.value = visitante.interes || '';
  form.comentario.value = visitante.comentario || '';
  form.consentimiento.checked = true;
  submitBtn.innerHTML = '<i class="bi bi-check2-circle me-2" aria-hidden="true"></i>Actualizar visitante';
  actualizarContadorComentario();
  form.scrollIntoView({ behavior: 'smooth', block: 'center' });
  form.nombre.focus();
}

function convertirCsv(datos) {
  const columnas = ['id', 'nombre', 'correo', 'telefono', 'municipio', 'interes', 'comentario', 'fechaRegistro'];
  const filas = datos.map((item) => columnas.map((columna) => `"${String(item[columna] ?? '').replaceAll('"', '""')}"`).join(','));
  return [columnas.join(','), ...filas].join('\n');
}

export function iniciarModuloVisitantes() {
  comentarioInput.addEventListener('input', actualizarContadorComentario);
  buscarInput.addEventListener('input', renderVisitantes);
  filtroInteres.addEventListener('change', renderVisitantes);

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    const datos = obtenerDatosFormulario(form);
    const esValido = validarVisitante(datos);
    marcarFormulario(form, esValido);

    if (!esValido) {
      mostrarError('Revisa el formulario', 'Corrige los campos resaltados antes de guardar. El telefono debe tener 10 digitos y el comentario minimo 10 caracteres.');
      return;
    }

    const duplicado = existeDuplicado(datos);
    if (duplicado) {
      mostrarError('Registro duplicado', 'Ya existe un visitante con ese correo o telefono. Revisa la tabla antes de guardar.');
      return;
    }

    const payload = {
      ...datos,
      correo: datos.correo.toLowerCase(),
      consentimiento: true,
      fechaRegistro: idInput.value
        ? visitantes.find((visitante) => Number(visitante.id) === Number(idInput.value))?.fechaRegistro || new Date().toISOString()
        : new Date().toISOString()
    };
    delete payload.id;

    try {
      if (idInput.value) {
        await putData(`${ENDPOINTS.visitantes}/${idInput.value}`, { id: Number(idInput.value), ...payload });
        mostrarExito('Registro actualizado', 'Los cambios del visitante quedaron guardados en JSON Server.');
      } else {
        await postData(ENDPOINTS.visitantes, payload);
        mostrarExito('Registro guardado', 'El visitante fue almacenado correctamente en JSON Server.');
      }
      resetFormulario();
      await cargarVisitantes();
      await actualizarDashboard();
    } catch (error) {
      mostrarError('No se pudo guardar', error.message);
    }
  });

  recargarBtn.addEventListener('click', async () => {
    try {
      await cargarVisitantes();
      await actualizarDashboard();
      mostrarExito('Datos actualizados', 'La tabla fue recargada desde JSON Server.');
    } catch (error) {
      mostrarError('Error al recargar', error.message);
    }
  });

  limpiarBtn.addEventListener('click', resetFormulario);

  tabla.addEventListener('click', async (event) => {
    const editar = event.target.closest('.editar-visitante');
    const eliminar = event.target.closest('.eliminar-visitante');

    if (editar) {
      const visitante = visitantes.find((item) => Number(item.id) === Number(editar.dataset.id));
      if (visitante) llenarFormulario(visitante);
      return;
    }

    if (eliminar) {
      const id = eliminar.dataset.id;
      const confirmacion = await confirmarAccion('Eliminar visitante', 'Esta accion elimina el registro de JSON Server.');
      if (!confirmacion.isConfirmed) return;
      try {
        await deleteData(`${ENDPOINTS.visitantes}/${id}`);
        await cargarVisitantes();
        await actualizarDashboard();
        mostrarExito('Registro eliminado', 'El visitante fue eliminado correctamente.');
      } catch (error) {
        mostrarError('No se pudo eliminar', error.message);
      }
    }
  });

  exportarJsonBtn.addEventListener('click', () => {
    descargarArchivo('visitantes-feria-rural-digital.json', JSON.stringify(visitantesFiltrados(), null, 2), 'application/json;charset=utf-8');
  });

  exportarCsvBtn.addEventListener('click', () => {
    descargarArchivo('visitantes-feria-rural-digital.csv', convertirCsv(visitantesFiltrados()), 'text/csv;charset=utf-8');
  });

  actualizarContadorComentario();
}
