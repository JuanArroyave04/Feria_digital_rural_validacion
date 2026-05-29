# Bitacora de validacion y correccion

**Integrantes:** Juan Esteban Rendon Arroyave y Jeronimo Roman  
**Grupo:** Mañana  
**Fecha:** 28/05/2026  
**Proyecto:** Feria Rural Digital - Entrega incremental documentada

| Fecha | Tipo de prueba | Resultado esperado | Resultado obtenido | Error encontrado | Correccion aplicada | Estado | Prioridad | Evidencia |
|---|---|---|---|---|---|---|---|---|
| 28/05/2026 | Formulario | El formulario debe rechazar campos vacios, correos invalidos, telefonos incorrectos y comentarios demasiado cortos. | El sistema muestra mensajes claros y no permite guardar datos incompletos. | La version inicial tenia validaciones basicas. | Se reforzo `validaciones.js` y `visitantes.js` con reglas de nombre, correo, telefono, municipio, comentario y consentimiento. | Corregido | Alta | `evidencias/pruebas/formulario-validaciones.png` |
| 28/05/2026 | Base de datos | El registro debe guardarse, editarse y eliminarse desde JSON Server. | Los registros se consultan desde `/visitantes` y se actualizan despues de cada accion. | La version inicial solo guardaba y recargaba. | Se agregaron `putData`, `deleteData`, modo edicion, eliminacion y actualizacion de tabla. | Corregido | Alta | `evidencias/json-server/api-visitantes.png` |
| 28/05/2026 | Integridad de datos | El sistema no debe permitir duplicados por correo o telefono. | El sistema bloquea un registro duplicado antes de enviarlo a JSON Server. | No existia control de duplicados. | Se agrego la funcion `existeDuplicado()` en `visitantes.js`. | Corregido | Alta | `evidencias/pruebas/formulario-validaciones.png` |
| 28/05/2026 | Responsive | El sitio debe verse bien en computador y celular. | El diseño mantiene jerarquia visual y permite usar formularios y tablas. | El diseño podia mejorar en espaciado, contraste y tabla responsive. | Se rediseño `styles.css` con tarjetas, toolbar, responsive y mejor contraste. | Corregido | Media | `evidencias/responsive/vista-movil.png` |
| 28/05/2026 | Consola | No deben aparecer errores criticos al cargar ni al usar los modulos. | La evidencia tecnica muestra verificacion correcta de estructura y build. | Era necesario comprobar que los cambios no rompieran importaciones ni endpoints. | Se ejecuto `npm run check` y `npm run build`. | Corregido | Alta | `evidencias/consola/consola-sin-errores.png` |
| 28/05/2026 | Documentacion | README, checklist, bitacora, informe, mapa conceptual y guion deben estar completos. | La entrega quedo documentada y lista para revision. | Las plantillas estaban incompletas. | Se diligenciaron los documentos principales y se agregaron documentos finales en Word y PDF. | Corregido | Media | `docs/Documento_Final_Semana15.pdf` |

## Reflexion breve

### 1. Cual fue la prueba mas importante que realizaste?

La prueba mas importante fue la validacion del formulario, porque protege la calidad de los datos antes de guardarlos en JSON Server. Si el formulario permite correos mal escritos, telefonos incompletos o registros duplicados, la informacion pierde valor y se dificulta usarla despues.

### 2. Que error o hallazgo te ayudo a mejorar el proyecto?

El hallazgo mas importante fue que la version inicial tenia validaciones funcionales pero basicas. Esto permitio mejorar el proyecto agregando reglas mas completas, control de duplicados, mensajes mas claros y acciones adicionales como editar, eliminar y exportar.

### 3. Como comprobaste que la correccion funciono?

Se comprobo ejecutando el proyecto, revisando la estructura con `npm run check`, generando la version de produccion con `npm run build`, revisando los datos en `db.json` y agregando evidencias visuales en la carpeta `evidencias/`.
