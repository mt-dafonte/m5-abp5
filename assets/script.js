async function consumirAPIFetch() {
    try {
        const response = await fetch('https://api.boostr.cl/feriados/en.json')
        const data = await response.json()
        const contenedor = document.getElementById('contenedor');

        /*Ejemplo profe
        data.data.forEach(feriado => {
            const div = document.createElement('div');
            div.innerHTML = `
            <h2>${feriado.date}</h2>
            <p>${feriado.title}</p>
            `;
            contenedor.appendChild(div);
        });*/

        const tabla = document.createElement('table');
        tabla.innerHTML = `
        <thead>
            <tr>
                <th>Fecha</th>
                <th>Título</th>
                <th>Tipo</th>

            </tr>
        </thead>

        <tbody></tbody>
        `;

        const tbody = tabla.querySelector('tbody');

        data.data.forEach(feriado => {
            const fila = document.createElement('tr');
            fila.innerHTML = `
            <td>${feriado.date}</td>
            <td>${feriado.title}</td>
            <td>${feriado.extra || '-'}</td>
            `;
            tbody.appendChild(fila);
        });

        contenedor.appendChild(tabla);
    } catch (error) {
        console.error('Error al consumir la API:', error);
        const contenedor = document.getElementById('contenedor');
        contenedor.innerHTML = ` 
        <div class="alert alert-danger text-center" role="alert">
        Error al cargar los feriados.
      </div>
      `;
    }
}


consumirAPIFetch();
