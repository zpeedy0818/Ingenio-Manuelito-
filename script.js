// Array para almacenar registros
let registros = [];
let reportCount = 1; // Contador para numerar reportes

document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('productionForm'); // Selecciona el formulario
    const generateReportBtn = document.getElementById('generateReport'); // Selecciona el botón de reporte
    const reportElement = document.getElementById('report'); // Selecciona el área de reportes

    // Registro de producción
    form.addEventListener('submit', (e) => {
        e.preventDefault(); // Evita recarga de página
        const turno = document.getElementById('turno').value; // Obtiene valor de turno
        const planta = document.getElementById('planta').value; // Obtiene valor de planta
        const tipoAzucar = document.getElementById('tipoAzucar').value; // Obtiene valor de tipo de azúcar
        const cantidad = parseFloat(document.getElementById('cantidad').value); // Obtiene cantidad como número

        if (cantidad >= 0) { // Valida cantidad no negativa
            registros.push({ turno, planta, tipoAzucar, cantidad }); // Añade al array
            form.reset(); // Resetea el formulario
            alert('Producción registrada con éxito.'); // Mensaje de confirmación
        } else {
            alert('La cantidad no puede ser negativa.'); // Mensaje de error
        }
    });

    // Generar reporte en nueva tabla acumulativa
    generateReportBtn.addEventListener('click', () => {
        if (registros.length === 0) { // Si no hay datos
            reportElement.insertAdjacentHTML('beforeend', '<p>No hay datos para mostrar.</p>'); // Añade mensaje
            return;
        }

        const resumen = {}; // Objeto para resumir totales
        registros.forEach(reg => { // Itera sobre registros
            const key = `${reg.turno}-${reg.planta}-${reg.tipoAzucar}`; // Clave única
            resumen[key] = (resumen[key] || 0) + reg.cantidad; // Acumula cantidad
        });

        const totalToneladas = registros.reduce((sum, reg) => sum + reg.cantidad, 0); // Suma total toneladas
        const costoPorTonelada = 180000; // Costo por tonelada
        const costoTotal = totalToneladas * costoPorTonelada; // Cálculo de costo total

        let tableHTML = `
            <h4 class="header-text">Reporte ${reportCount}</h4> <!-- Título del reporte con número -->
            <table class="table"> <!-- Tabla con clase de Bootstrap -->
                <thead>
                    <tr>
                        <th>Turno</th>
                        <th>Planta</th>
                        <th>Tipo de Azúcar</th>
                        <th>Total (toneladas)</th>
                    </tr>
                </thead>
                <tbody>
        `;
        for (let key in resumen) { // Itera sobre resumen
            const [turno, planta, tipoAzucar] = key.split('-'); // Desglosa clave
            tableHTML += `
                <tr>
                    <td>${turno}</td>
                    <td>${planta}</td>
                    <td>${tipoAzucar === 'blanca' ? 'Azúcar Blanca' : tipoAzucar === 'cruda' ? 'Azúcar Cruda' : 'Azúcar Orgánica'}</td> <!-- Nombre completo del tipo -->
                    <td>${resumen[key]}</td> <!-- Total por fila -->
                </tr>
            `;
        }
        tableHTML += `
                </tbody>
                <tfoot>
                    <tr class="total-row"> <!-- Fila de total toneladas -->
                        <td colspan="3">Total Toneladas</td>
                        <td>${totalToneladas}</td>
                    </tr>
                    <tr class="total-row"> <!-- Fila de costo total -->
                        <td colspan="3">Costo Total</td>
                        <td>$${costoTotal.toLocaleString()}</td> <!-- Formato de moneda -->
                    </tr>
                </tfoot>
            </table>
        `;
        reportElement.insertAdjacentHTML('beforeend', tableHTML); // Añade la nueva tabla al final
        reportCount++; // Incrementa el contador para el próximo reporte
        registros = []; // FIX: Limpia el array para que el próximo reporte sea solo con datos nuevos
    });
});