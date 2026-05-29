# Feria Rural Digital - Entrega incremental documentada

## 1. Nombre del proyecto

**Feria Rural Digital - Entrega incremental documentada con JSON Server**

## 2. Integrantes

- Juan Esteban Rendon Arroyave
- Jeronimo Roman

**Grupo:** Mañana  
**Fecha:** 28/05/2026

## 3. Descripcion general

Este proyecto es una aplicacion web educativa para registrar visitantes de una Feria Rural Digital, documentar pruebas tecnicas, controlar el cumplimiento de requisitos y preparar la exposicion final del proyecto. La entrega integra frontend, validaciones, JSON Server, dashboard, bitacora, checklist, evidencias y documentacion tecnica.

La mejora principal consistio en convertir una base funcional en una version mas completa, profesional, verificable y presentable. El proyecto permite demostrar no solo que el codigo funciona, sino tambien que fue probado, corregido, documentado y preparado para explicarse tecnicamente.

## 4. Objetivo del proyecto

Desarrollar y presentar una version incremental de un proyecto web que permita registrar datos, validar informacion, guardar registros en JSON Server, generar evidencias, documentar pruebas y preparar una exposicion tecnica clara.

## 5. Tecnologias utilizadas

| Tecnologia | Uso dentro del proyecto |
|---|---|
| HTML | Define la estructura semantica de la pagina, formularios, tablas y secciones. |
| CSS | Mejora la interfaz visual, responsive, contraste, tarjetas, botones y formularios. |
| JavaScript | Controla validaciones, eventos, consumo de API, edicion, eliminacion y exportacion. |
| Vite | Sirve el proyecto en entorno de desarrollo y genera la version de produccion. |
| Bootstrap | Aporta componentes responsive y estructura visual base. |
| Bootstrap Icons | Agrega iconos para mejorar claridad visual de botones y secciones. |
| SweetAlert2 | Muestra mensajes de exito, error y confirmacion mas profesionales. |
| Chart.js | Genera el grafico del dashboard de seguimiento. |
| JSON Server | Simula una API local y permite guardar datos en `db.json`. |

## 6. Instalacion

```bash
npm install
```

Si aparece un problema por dependencias, se recomienda revisar que Node.js este instalado y ejecutar nuevamente el comando desde la carpeta raiz del proyecto.

## 7. Ejecucion

```bash
npm run start
```

URLs principales:

- Sitio web: `http://localhost:5173`
- API JSON Server: `http://localhost:3001`
- Visitantes: `http://localhost:3001/visitantes`
- Bitacora: `http://localhost:3001/bitacora`
- Checklist: `http://localhost:3001/checklist`
- Exposicion: `http://localhost:3001/exposicion`

Comandos adicionales:

```bash
npm run check
npm run build
npm run reset-db
```

## 8. Estructura de carpetas

| Carpeta o archivo | Funcion |
|---|---|
| `index.html` | Contiene la estructura principal del sitio, formularios, tabla, dashboard y exposicion. |
| `src/css/styles.css` | Contiene el diseño profesional, responsive, botones, tarjetas y estados visuales. |
| `src/js/` | Contiene la logica modular de API, visitantes, bitacora, checklist, dashboard y validaciones. |
| `db.json` | Base de datos local usada por JSON Server. |
| `docs/` | Documentacion tecnica, bitacora, checklist, informe, mapa conceptual y guion. |
| `evidencias/` | Capturas generadas para pruebas, consola, JSON Server, responsive y comparacion. |
| `scripts/` | Scripts de verificacion, reseteo de base y creacion de carpetas de evidencia. |

## 9. Funcionalidades implementadas

1. Registro de visitantes con validacion fuerte.
2. Consulta de visitantes desde JSON Server.
3. Busqueda por nombre, correo, telefono, municipio o interes.
4. Filtro por interes principal.
5. Edicion de registros existentes.
6. Eliminacion de registros con confirmacion.
7. Exportacion de visitantes en JSON y CSV.
8. Bitacora de validacion y correccion.
9. Checklist de requisitos con evidencias.
10. Dashboard de seguimiento con metricas y grafico.
11. Guion de exposicion tecnica editable.
12. Documentacion final con evidencias.

## 10. Validaciones implementadas

| Campo o modulo | Validacion aplicada |
|---|---|
| Nombre | Debe incluir nombre y apellido, minimo 5 caracteres, sin numeros ni simbolos. |
| Correo | Debe tener formato valido y no repetirse. |
| Telefono | Debe iniciar por 3 y tener exactamente 10 digitos. |
| Municipio o vereda | No puede quedar vacio y debe tener minimo 3 caracteres. |
| Interes | Debe seleccionarse una opcion valida. |
| Comentario | Debe tener minimo 10 caracteres y maximo 180. |
| Consentimiento | Debe estar marcado antes de guardar. |
| Duplicados | No permite repetir correo ni telefono. |
| Bitacora | Exige fecha, tipo, esperado, obtenido, error, correccion, estado y prioridad. |

## 11. Pruebas realizadas

| Prueba | Resultado |
|---|---|
| Formulario vacio | El sistema muestra errores y no guarda el registro. |
| Correo invalido | El sistema solicita un correo con formato correcto. |
| Telefono invalido | El sistema exige 10 digitos numericos iniciando por 3. |
| Registro duplicado | El sistema bloquea correos o telefonos repetidos. |
| Guardado en JSON Server | El registro aparece en `/visitantes`. |
| Edicion de registro | Los datos se actualizan correctamente en JSON Server. |
| Eliminacion de registro | El sistema confirma antes de eliminar y actualiza la tabla. |
| Exportacion | Se generan archivos JSON y CSV desde los datos filtrados. |
| Consola del navegador | No se reportan errores criticos segun la evidencia generada. |
| Vista responsive | El diseño se adapta a una pantalla tipo celular. |

## 12. Errores encontrados y correcciones aplicadas

| Error o hallazgo | Correccion aplicada | Evidencia |
|---|---|---|
| Validaciones iniciales demasiado basicas. | Se reforzo `validaciones.js` y `visitantes.js`. | `evidencias/pruebas/formulario-validaciones.png` |
| No existian acciones de editar y eliminar. | Se agregaron `putData`, `deleteData`, botones de accion y modo edicion. | `evidencias/pruebas/registro-guardado-tabla.png` |
| La interfaz podia verse mas basica. | Se rediseño `styles.css` con hero, tarjetas, tabla, responsive y mejor contraste. | `evidencias/responsive/vista-movil.png` |
| La documentacion estaba incompleta. | Se diligenciaron README, bitacora, checklist, informe, mapa conceptual y guion. | `docs/Documento_Final_Semana15.pdf` |
| Faltaban evidencias organizadas. | Se agregaron capturas en la carpeta `evidencias/`. | `evidencias/README.md` |

## 13. Mejora incremental aplicada

Se implemento una mejora incremental integral: validaciones mas estrictas, control de duplicados, busqueda, filtro, edicion, eliminacion, exportacion JSON/CSV, interfaz profesional, dashboard actualizado, documentacion completa y evidencias visuales. Esta mejora convierte el proyecto en una entrega mas cercana a un proceso real de desarrollo, validacion y presentacion de software.

## 14. Evidencias

| Evidencia | Ruta |
|---|---|
| Proyecto funcionando | `evidencias/pruebas/proyecto-funcionando.png` |
| Validacion del formulario | `evidencias/pruebas/formulario-validaciones.png` |
| Registro y tabla | `evidencias/pruebas/registro-guardado-tabla.png` |
| JSON Server | `evidencias/json-server/api-visitantes.png` |
| Consola sin errores criticos | `evidencias/consola/consola-sin-errores.png` |
| Responsive | `evidencias/responsive/vista-movil.png` |
| Comparacion antes/despues | `evidencias/antes-despues/comparacion-antes-despues.png` |
| Dashboard | `evidencias/pruebas/dashboard-avance.png` |

## 15. Preparacion de exposicion

En la exposicion se explicara el objetivo del proyecto, las tecnologias utilizadas, la estructura de carpetas, las funcionalidades principales, las validaciones implementadas, las pruebas realizadas, los errores corregidos, las evidencias generadas y las mejoras futuras propuestas.

## 16. Reflexion final

Al documentar el proyecto aprendimos que una entrega profesional no depende solo de que el codigo funcione, sino de que otra persona pueda entenderlo, instalarlo, ejecutarlo y revisar sus resultados. Al validar y corregir aprendimos que los formularios deben proteger la calidad de los datos y que cada cambio debe comprobarse con pruebas. En una siguiente version mejorariamos la conexion con una base de datos real, agregariamos autenticacion, permisos de usuario y pruebas automatizadas.
