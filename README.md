# MÓDULO 5: Programación avanzada en Javascript
María Teresa de la Fuente C.

## Ruta de repositorio: 
mt-dafonte/m5-abp5

# Actividad M5-ABP5_Consumo de API con Javascript

## Descripción

Desarrollo de sitio web que permite **consultar y visualizar los feriados de Chile para el año actual** consumiendo una API pública.

El sitio web obtiene información de los feriados de Chile desde la API:

> [https://api.boostr.cl/feriados/en.json](https://api.boostr.cl/feriados/en.json)

Una vez obtenidos los datos, se muestran en una **tabla HTML** con los campos:
- **Fecha**
- **Título**
- **Tipo (extra)**

La interfaz fue diseñada utilizando **Bootstrap 5**, logrando una presentación limpia, centrada y responsiva.

---

## Objetivo de la actividad

- Aplicar el uso de **fetch()** para el consumo de APIs REST.
- Manipular datos **JSON** y mostrarlos dinámicamente en el DOM.
- Implementar una **estructura HTML simple** y ordenada.
- Utilizar una **librería CSS externa** (en este caso, Bootstrap) para mejorar la presentación.

---

## Tecnologías utilizadas

- **HTML5** → Estructura del sitio.  
- **CSS3** → Estilos personalizados.  
- **Bootstrap 5.0.2** → Diseño responsivo y componentes base.  
- **JavaScript (ES6)** → Lógica principal, consumo de API y manipulación del DOM.  
- **API pública de feriados** → [https://api.boostr.cl/feriados/en.json](https://api.boostr.cl/feriados/en.json)

---

## Estructura del proyecto

```
/M5-ABP5_Feriados
│
├── index.html
└── assets/
├── styles.css
└── script.js
```
## Código principal

### `index.html`
Estructura base del proyecto. Carga Bootstrap, los estilos personalizados y el script de la aplicación.

Incluye:
- Encabezado principal.
- Contenedor dinámico para la tabla (`#contenedor`).
- Pie de página con autor y año.

### `assets/styles.css`
Define los estilos personalizados del sitio:

- Colores principales (`#0d6efd` para encabezado y bordes).
- Centrado de tabla.
- Bordes visibles en celdas.
- Estilo del footer.

### `assets/script.js`
Código JavaScript que:
1. Consume la API mediante `fetch()`.
2. Procesa la respuesta en formato JSON.
3. Crea dinámicamente una tabla HTML.
4. Inserta los datos (fecha, título y tipo) en el DOM.
5. Maneja errores mostrando un mensaje de alerta en caso de fallo.

---

## Cómo ejecutar el proyecto

1. Clona o descarga este repositorio.  
2. Asegúrate de mantener la estructura de carpetas (`index.html` y carpeta `assets/`).  
3. Abre el archivo **index.html** en tu navegador.  
4. Espera unos segundos y verás la tabla de feriados cargada dinámicamente.