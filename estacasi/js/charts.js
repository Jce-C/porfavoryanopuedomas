// ========================================
// CHART.JS - GRÁFICOS CON NUEVA PALETA
// ========================================

let chartHistograma = null;
let chartPastel = null;
let chartBoxPlot = null;

const CHART_COLORS = {
    primary: '#D9A590',
    secondary: '#E8A9A3',
    tertiary: '#D4C89F',
    green: '#476645',
    pink: '#D9A7B0',
    text: '#5A4A4A',
    grid: 'rgba(90, 74, 74, 0.1)',
    palette: ['#E8B4BC', '#E8A9A3', '#D4C89F', '#A8B89F', '#D8A5AA', '#E8B9A9', '#B6D7A8', '#D9A7B0']
};

function resetCanvas(id) {
    const canvas = document.getElementById(id);
    if (!canvas) return null;

    // Limpiar cualquier estilo inline que Chart.js haya añadido
    canvas.removeAttribute('style');
    canvas.style.width = '';
    canvas.style.height = '';
    
    // Resetear el tamaño del canvas
    const parent = canvas.parentNode;
    const computedStyle = window.getComputedStyle(parent);
    canvas.width = parseInt(computedStyle.width);
    
    // Altura especial para boxplot
    if (id === 'boxplot') {
        canvas.height = 300;
    } else {
        canvas.height = 260;
    }
    
    return canvas;
}

function generarGraficos(tabla, datosRaw = [], tipoDato = 'cuantitativo') {
    // Destruir gráficos existentes antes de crear nuevos
    if (chartHistograma) {
        chartHistograma.destroy();
        chartHistograma = null;
    }
    if (chartPastel) {
        chartPastel.destroy();
        chartPastel = null;
    }
    if (chartBoxPlot) {
        chartBoxPlot.destroy();
        chartBoxPlot = null;
    }

    const labels = tabla.map(t => String(t.x));
    const dataFi = tabla.map(t => Number(t.fi));
    const dataPi = tabla.map(t => Number(t.pi));

    try {
        const canvas1 = resetCanvas('mainChart');
        if (canvas1) {
            chartHistograma = new Chart(canvas1.getContext('2d'), {
                type: 'bar',
                data: {
                    labels: labels,
                    datasets: [{
                        label: 'Frecuencia Absoluta',
                        data: dataFi,
                        backgroundColor: '#D9A590',
                        borderColor: '#D9A590',
                        borderWidth: 2,
                        borderRadius: 6
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: {
                        legend: { display: false },
                        tooltip: {
                            backgroundColor: 'rgba(255, 255, 255, 0.9)',
                            titleColor: CHART_COLORS.text,
                            bodyColor: CHART_COLORS.text,
                            borderColor: CHART_COLORS.grid,
                            borderWidth: 1
                        },
                        zoom: {
                            limits: { y: { min: 0 } },
                            pan: { enabled: true, mode: 'xy' },
                            zoom: {
                                wheel: { enabled: true },
                                pinch: { enabled: true },
                                mode: 'xy'
                            }
                        }
                    },
                    scales: {
                        y: {
                            beginAtZero: true,
                            ticks: { color: CHART_COLORS.text },
                            grid: { color: CHART_COLORS.grid }
                        },
                        x: {
                            ticks: { color: CHART_COLORS.text },
                            grid: { color: CHART_COLORS.grid }
                        }
                    }
                }
            });
        }
    } catch (e) { console.warn("Error Histograma:", e); }

    try {
        const canvas2 = resetCanvas('pieChart');
        if (canvas2) {
            const backgroundColors = dataPi.map((_, i) => CHART_COLORS.palette[i % CHART_COLORS.palette.length]);

            chartPastel = new Chart(canvas2.getContext('2d'), {
                type: 'pie',
                data: {
                    labels: labels,
                    datasets: [{
                        data: dataPi,
                        backgroundColor: backgroundColors,
                        borderWidth: 3,
                        borderColor: '#ffffff',
                        hoverBorderWidth: 4,
                        hoverOffset: 15
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    layout: {
                        padding: 15
                    },
                    plugins: {
                        legend: {
                            position: 'bottom',
                            labels: {
                                color: CHART_COLORS.text,
                                padding: 12,
                                font: { size: 11, weight: '500' },
                                boxWidth: 18,
                                boxHeight: 18,
                                useBorderRadius: true,
                                borderRadius: 4
                            }
                        },
                        tooltip: {
                            backgroundColor: 'rgba(255, 255, 255, 0.95)',
                            titleColor: CHART_COLORS.text,
                            bodyColor: CHART_COLORS.text,
                            borderColor: CHART_COLORS.grid,
                            borderWidth: 2,
                            padding: 12,
                            displayColors: true,
                            callbacks: {
                                label: function(context) {
                                    let label = context.label || '';
                                    if (label) {
                                        label += ': ';
                                    }
                                    label += context.parsed.toFixed(2) + '%';
                                    return label;
                                }
                            }
                        }
                    }
                }
            });
        }
    } catch (e) { console.warn("Error Pie Chart:", e); }

    if (tipoDato === 'cuantitativo' && datosRaw.length > 0) {
        try {
            const canvas3 = resetCanvas('boxplot');
            if (canvas3 && typeof Chart.controllers.boxplot !== 'undefined') {
                const sorted = [...datosRaw].sort((a, b) => a - b);
                const min = sorted[0];
                const max = sorted[sorted.length - 1];
                const q1 = sorted[Math.floor(sorted.length * 0.25)];
                const q2 = sorted[Math.floor(sorted.length * 0.5)];
                const q3 = sorted[Math.floor(sorted.length * 0.75)];
                
                chartBoxPlot = new Chart(canvas3.getContext('2d'), {
                    type: 'boxplot',
                    data: {
                        labels: ['Distribución'],
                        datasets: [{
                            label: 'Datos',
                            data: [datosRaw],
                            backgroundColor: 'rgba(107, 142, 107, 0.4)',
                            borderColor: '#6B8E6B',
                            borderWidth: 2,
                            outlierBackgroundColor: '#BC8389',
                            outlierBorderColor: '#BC8389',
                            outlierRadius: 4,
                            itemRadius: 0,
                            itemStyle: 'circle',
                            itemBackgroundColor: '#6B8E6B',
                            itemBorderColor: '#6B8E6B'
                        }]
                    },
                    options: {
                        indexAxis: 'y',
                        responsive: true,
                        maintainAspectRatio: false,
                        plugins: {
                            legend: { display: false },
                            title: {
                                display: true,
                                text: 'Diagrama de Caja y Bigotes',
                                color: CHART_COLORS.text,
                                font: {
                                    size: 16,
                                    weight: 'bold',
                                    family: 'Poppins'
                                },
                                padding: { bottom: 10 }
                            },
                            tooltip: {
                                enabled: true,
                                backgroundColor: 'rgba(255, 255, 255, 0.95)',
                                titleColor: CHART_COLORS.text,
                                bodyColor: CHART_COLORS.text,
                                borderColor: '#6B8E6B',
                                borderWidth: 2,
                                padding: 12,
                                displayColors: false,
                                callbacks: {
                                    label: function(context) {
                                        const label = context.dataset.label || '';
                                        return [
                                            `Mínimo: ${min.toFixed(2)}`,
                                            `Q1: ${q1.toFixed(2)}`,
                                            `Mediana: ${q2.toFixed(2)}`,
                                            `Q3: ${q3.toFixed(2)}`,
                                            `Máximo: ${max.toFixed(2)}`
                                        ];
                                    }
                                }
                            }
                        },
                        scales: {
                            x: {
                                title: {
                                    display: true,
                                    text: 'Valores',
                                    color: CHART_COLORS.text,
                                    font: { size: 12, weight: 'bold' }
                                },
                                ticks: { 
                                    color: CHART_COLORS.text,
                                    font: { size: 11 }
                                },
                                grid: { 
                                    color: CHART_COLORS.grid,
                                    drawBorder: true,
                                    borderColor: CHART_COLORS.text
                                }
                            },
                            y: {
                                title: {
                                    display: true,
                                    text: 'Distribución',
                                    color: CHART_COLORS.text,
                                    font: { size: 12, weight: 'bold' }
                                },
                                ticks: { 
                                    color: CHART_COLORS.text,
                                    font: { size: 11 }
                                },
                                grid: { 
                                    display: false,
                                    drawBorder: true,
                                    borderColor: CHART_COLORS.text
                                }
                            }
                        }
                    }
                });
            }
        } catch (e) { console.warn("Error BoxPlot:", e); }
    } else {
        const canvas3 = document.getElementById('boxplot');
        if (canvas3) {
            const ctx = canvas3.getContext('2d');
            ctx.clearRect(0, 0, canvas3.width, canvas3.height);
            ctx.font = '14px Poppins';
            ctx.fillStyle = CHART_COLORS.text;
            ctx.textAlign = 'center';
            ctx.fillText('No disponible para datos cualitativos', canvas3.width / 2, canvas3.height / 2);
        }
    }
}
