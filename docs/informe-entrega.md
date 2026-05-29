# Informe final de entrega

## Datos generales

- **Nombre del proyecto:** Feria Rural Digital - Entrega incremental documentada
- **Integrantes:** Juan Esteban Rendon Arroyave y Jeronimo Roman
- **Grupo:** Mañana
- **Fecha:** 28/05/2026

## Resumen del proyecto

El proyecto consiste en una aplicacion web para registrar visitantes de una Feria Rural Digital y documentar el proceso tecnico de validacion, correccion y exposicion. La entrega incluye formularios, tabla de registros, JSON Server, bitacora de pruebas, checklist de requisitos, dashboard de avance, guion de exposicion y evidencias organizadas.

## Funcionalidad incremental agregada

La funcionalidad incremental principal fue la mejora integral del sistema de visitantes. Se reforzaron las validaciones, se agrego control de duplicados, busqueda, filtro, edicion, eliminacion y exportacion en JSON/CSV. Tambien se mejoro el diseño visual y responsive, y se completo la documentacion tecnica requerida.

## Pruebas realizadas

1. Apertura del proyecto en navegador.
2. Revision de JSON Server y endpoint `/visitantes`.
3. Envio del formulario vacio.
4. Prueba de correo invalido.
5. Prueba de telefono invalido.
6. Prueba de comentario demasiado corto.
7. Registro correcto de visitante.
8. Validacion de duplicados por correo o telefono.
9. Edicion y eliminacion de registros.
10. Busqueda, filtro y exportacion.
11. Revision responsive.
12. Revision de estructura con `npm run check`.
13. Generacion de build con `npm run build`.

## Correcciones aplicadas

- Se agregaron validaciones mas estrictas en `src/js/validaciones.js`.
- Se agrego gestion completa de visitantes en `src/js/visitantes.js`.
- Se agregaron `putData` y `deleteData` en `src/js/api.js`.
- Se mejoro el diseño en `src/css/styles.css`.
- Se agregaron campos nuevos en `index.html`.
- Se completo `README_ENTREGA.md`.
- Se completo la bitacora, checklist, decisiones tecnicas, guion, mapa conceptual e informe.

## Evidencias adjuntas

| Evidencia | Ubicacion |
|---|---|
| Proyecto funcionando | `evidencias/pruebas/proyecto-funcionando.png` |
| Formulario con validaciones | `evidencias/pruebas/formulario-validaciones.png` |
| Registro guardado y tabla | `evidencias/pruebas/registro-guardado-tabla.png` |
| API JSON Server | `evidencias/json-server/api-visitantes.png` |
| Consola y verificacion | `evidencias/consola/consola-sin-errores.png` |
| Vista movil | `evidencias/responsive/vista-movil.png` |
| Comparacion antes/despues | `evidencias/antes-despues/comparacion-antes-despues.png` |
| Dashboard | `evidencias/pruebas/dashboard-avance.png` |

## Conclusiones

El proyecto final demuestra que una entrega profesional requiere codigo funcional, validaciones, interfaz clara, pruebas, evidencias y documentacion. La actividad permitio comprender la importancia de documentar decisiones tecnicas, registrar pruebas en una bitacora, corregir errores y preparar una exposicion con argumentos tecnicos. En una siguiente version se podria agregar autenticacion, permisos, base de datos real y pruebas automatizadas.
