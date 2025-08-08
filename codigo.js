document.addEventListener('DOMContentLoaded', (event) => {
    var ctx = document.getElementById('hoursChart').getContext('2d');
    
    // Datos para quehaceres domésticos
    var totalHoursDomestic = [38015029.0, 32343473.0, 34207325.0, 35798981.0, 34903636.0, 33586182.0, 37826308.0, 41710302.0, 39536853.0, 36319418.0, 32051440.0];
    var percentGirlsDomestic = [53.775750, 53.650648, 53.089027, 52.581620, 52.255212, 51.907300, 51.392880, 50.978650, 51.371850, 51.823440, 52.395240];
    var percentBoysDomestic = [46.224250, 46.349352, 46.910973, 47.418380, 47.744788, 48.092700, 48.607120, 49.021350, 48.628150, 48.176560, 47.604760];

    // Datos para proporcionar mantenimiento
    var totalHoursMaintenance = [18015029.0, 22343473.0, 24207325.0, 25798981.0, 24903636.0, 23586182.0, 27826308.0, 31710302.0, 29536853.0, 26319418.0, 22051440.0];
    var percentGirlsMaintenance = [40.0, 41.0, 42.0, 43.0, 44.0, 45.0, 46.0, 47.0, 48.0, 49.0, 50.0];
    var percentBoysMaintenance = [60.0, 59.0, 58.0, 57.0, 56.0, 55.0, 54.0, 53.0, 52.0, 51.0, 50.0];

    // Función para calcular los datos para las barras apiladas
    function calculateStackedData(totalHours, percentGirls, percentBoys) {
        var girlsData = totalHours.map((total, index) => total * (percentGirls[index] / 100));
        var boysData = totalHours.map((total, index) => total * (percentBoys[index] / 100));
        return { girlsData, boysData };
    }

    var domesticData = calculateStackedData(totalHoursDomestic, percentGirlsDomestic, percentBoysDomestic);
    var maintenanceData = calculateStackedData(totalHoursMaintenance, percentGirlsMaintenance, percentBoysMaintenance);

    var myChart = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: [2012, 2013, 2014, 2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022],
            datasets: [
                {
                    label: 'Girls - Domestic Chores',
                    data: domesticData.girlsData,
                    backgroundColor: '#b96cf5',
                    stack: 'Domestic'
                },
                {
                    label: 'Boys - Domestic Chores',
                    data: domesticData.boysData,
                    backgroundColor: '#99f2d6',
                    stack: 'Domestic'
                },
                {
                    label: 'Girls - Maintenance',
                    data: maintenanceData.girlsData,
                    backgroundColor: '#714791',
                    stack: 'Maintenance'
                },
                {
                    label: 'Boys - Maintenance',
                    data: maintenanceData.boysData,
                    backgroundColor: '#38a67c',
                    stack: 'Maintenance'
                }
            ]
        },
        options: {
            plugins: {
                title: {
                    display: true,
                    text: 'Horas por tipo de función en menores de entre 5 y 11 años de edad '
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    title: {
                        display: true,
                        text: 'Horas Totales'
                    }
                },
                x: {
                    title: {
                        display: true,
                        text: 'Años'
                    }
                }
            }
        }
    });
});

//segundo grafico

document.addEventListener('DOMContentLoaded', function () {
    const ctx = document.getElementById('myChart').getContext('2d');

    const datasets = {
        '2003': [
            { label: 'Soltero - Hombres', data: [-11868, -26403, -12148, -19762, -15250, -5599], backgroundColor: '#FF9999', stack: 'Hombres' },
            { label: 'Casado o unido - Hombres', data: [-16425, -36964, -6664, -62063, -67403, -12545], backgroundColor: '#FFB266', stack: 'Hombres' },
            { label: 'Separado, divorciado o viudo - Hombres', data: [-1536, -2975, -1456, -4254, -2305, -510], backgroundColor: '#FFCC66', stack: 'Hombres' },
            { label: 'Soltero - Mujeres', data: [53556, 53540, 44636, 22523, 46615, 7616], backgroundColor: '#66B2FF', stack: 'Mujeres' },
            { label: 'Casada o unida - Mujeres', data: [265724, 174109, 96682, 105741, 209488, 18628], backgroundColor: '#6699FF', stack: 'Mujeres' },
            { label: 'Separada, divorciada o viuda - Mujeres', data: [39804, 30678, 9111, 18585, 24550, 4001], backgroundColor: '#66CCFF', stack: 'Mujeres' }
        ],
        '2022': [
            { label: 'Soltero - Hombres', data: [-109828, -182803, -57681, -64189, -120063, -62024], backgroundColor: '#FF9999', stack: 'Hombres' },
            { label: 'Casado o unido - Hombres', data: [-380001, -345745, -64819, -264490, -285904, -138511], backgroundColor: '#FFB266', stack: 'Hombres' },
            { label: 'Separado, divorciado o viudo - Hombres', data: [-93394, -63754, -5685, -22800, -64288, -22304], backgroundColor: '#FFCC66', stack: 'Hombres' },
            { label: 'Soltero - Mujeres', data: [309866, 237760, 121544, 78291, 296431, 145400], backgroundColor: '#66B2FF', stack: 'Mujeres' },
            { label: 'Casada o unida - Mujeres', data: [803180, 660631, 266552, 349509, 742473, 228557], backgroundColor: '#6699FF', stack: 'Mujeres' },
            { label: 'Separada, divorciada o viuda - Mujeres', data: [200882, 271010, 68436, 53076, 296520, 42090], backgroundColor: '#66CCFF', stack: 'Mujeres' }
        ]
    };

    const labels = ['Alimentos', 'Limpieza y mantenimiento', 'Cuidado personal', 'Compras y administración', 'Cuidados y apoyo', 'Ayuda a otros'];

    const data = {
        labels: labels,
        datasets: datasets['2003'] // Datos iniciales (año 2003)
    };

    const options = {
        responsive: true,
        plugins: {
            legend: {
                position: 'top',
            },
            title: {
                display: true,
                text: 'Distribución de Actividades por Género y Estado Conyugal'
            },
            annotation: {
                annotations: {
                    label1: {
                        type: 'label',
                        content: ['Hombres'],
                        position: 'start',
                        xValue: -600000,
                        yValue: 'Alimentos',
                        xAdjust: -50,
                        yAdjust: -20,
                        backgroundColor: 'rgba(255, 99, 132, 0.25)',
                        font: {
                            size: 14,
                            weight: 'bold'
                        }
                    },
                    label2: {
                        type: 'label',
                        content: ['Mujeres'],
                        position: 'start',
                        xValue: 1400000,
                        yValue: 'Alimentos',
                        xAdjust: 50,
                        yAdjust: -20,
                        backgroundColor: 'rgba(54, 162, 235, 0.25)',
                        font: {
                            size: 14,
                            weight: 'bold'
                        }
                    }
                }
            },
            tooltip: {
                callbacks: {
                    label: function (tooltipItem) {
                        let label = tooltipItem.dataset.label || '';
                        if (label) {
                            label += ': ';
                        }
                        label += Math.abs(tooltipItem.raw);
                        return label;
                    }
                }
            }
        },
        indexAxis: 'y',
        scales: {
            x: {
                stacked: true,
                title: {
                    display: true,
                    text: 'Valor total en millones de pesos del trabajo no remunerado realizado en los hogares.'
                }
            },
            y: {
                stacked: true
            }
        }
    };

    const chart = new Chart(ctx, {
        type: 'bar',
        data: data,
        options: options
    });

    document.getElementById('yearSelect').addEventListener('change', function () {
        const year = this.value;
        chart.data.datasets = datasets[year];
        chart.update();
    });
});


//Extra
document.addEventListener('DOMContentLoaded', () => {
    function loadMainContent() {
        fetch('mainContent.html')
            .then(response => response.text())
            .then(data => {
                document.getElementById('main-content').innerHTML = data;
            })
            .catch(error => console.error('Error loading main content:', error));
    }

    function showChart(chartId) {
        const charts = document.querySelectorAll('.chart-container');
        const mainContent = document.getElementById('main-content');
        const mainContentt = document.getElementById('main-contentt');

        charts.forEach(chart => chart.style.display = 'none');
        if (mainContent) mainContent.style.display = 'none';
        if (mainContentt) mainContentt.style.display = 'none';

        if (chartId) {
            document.getElementById(chartId).style.display = 'block';
        } else {
            if (mainContent) mainContent.style.display = 'block';
            if (mainContentt) mainContentt.style.display = 'flex'; // Change from 'block' to 'flex' for flexbox layout
        }
    }

    document.getElementById('button-home').addEventListener('click', () => showChart(null));
    document.getElementById('button-maternidad').addEventListener('click', () => showChart('chart-maternidad'));
    document.getElementById('button-infancias').addEventListener('click', () => showChart('chart-infancias'));
    document.getElementById('button-general').addEventListener('click', () => showChart('chart-general'));
    document.getElementById('button-estadoConyugal').addEventListener('click', () => showChart('chart-actividades'));

    loadMainContent(); // Load the main content initially
});


//cuarto grafico
/*
const ctx = document.getElementById('childChart').getContext('2d');
const data = {
    labels: ["Proporcionar alimentos", "Proporcionar limpieza y mantenimiento", 
             "Proporcionar limpieza y cuidado de la", "Proporcionar compras y administración", 
             "Proporcionar cuidados y apoyo", "Proporcionar ayuda a otros hogares y"],
    datasets: [
        {
            label: 'Mujeres - Con menores de 6 años',
            data: [382203, 304922, 131746, 142254, 764764, 71535],
            backgroundColor: 'rgba(255, 99, 132, 0.5)',
            borderColor: 'rgba(255, 99, 132, 1)',
            borderWidth: 1
        },
        {
            label: 'Mujeres - Sin menores de 6 años',
            data: [929532, 864125, 324786, 337969, 570660, 344492],
            backgroundColor: 'rgba(54, 162, 235, 0.5)',
            borderColor: 'rgba(54, 162, 235, 1)',
            borderWidth: 1
        },
        {
            label: 'Hombres - Con menores de 6 años',
            data: [55348, 108065, 29550, 82570, 78299, 38240],
            backgroundColor: 'rgba(255, 206, 86, 0.5)',
            borderColor: 'rgba(255, 206, 86, 1)',
            borderWidth: 1
        },
        {
            label: 'Hombres - Sin menores de 6 años',
            data: [250877, 420335, 98635, 269906, 368324, 183890],
            backgroundColor: 'rgba(75, 192, 192, 0.5)',
            borderColor: 'rgba(75, 192, 192, 1)',
            borderWidth: 1
        }
    ]
};

const config = {
    type: 'bar',
    data: data,
    options: {
        responsive: true,
        plugins: {
            legend: {
                position: 'top',
            },
            title: {
                display: true,
                text: 'Distribución de gastos por concepto, género y presencia de menores de 6 años'
            }
        },
        scales: {
            x: {
                title: {
                    display: true,
                    text: 'Concepto'
                }
            },
            y: {
                title: {
                    display: true,
                    text: 'Millones de pesos a precios corrientes'
                }
            }
        }
    }
};

new Chart(ctx, config);
*/

document.addEventListener('DOMContentLoaded', function () {
    const ctx = document.getElementById('childChart').getContext('2d');

    const data = {
        labels: ["Proporcionar alimentos", "Proporcionar limpieza y mantenimiento", 
                 "Proporcionar limpieza y cuidado de la", "Proporcionar compras y administración", 
                 "Proporcionar cuidados y apoyo", "Proporcionar ayuda a otros hogares y"],
        datasets: [
            {
                label: 'Mujeres - Con menores de 6 años',
                data: [382203, 304922, 131746, 142254, 764764, 71535],
                backgroundColor: 'rgba(255, 99, 132, 0.5)',
                borderColor: 'rgba(255, 99, 132, 1)',
                borderWidth: 1,
                stack: 'Mujeres'
            },
            {
                label: 'Mujeres - Sin menores de 6 años',
                data: [929532, 864125, 324786, 337969, 570660, 344492],
                backgroundColor: 'rgba(54, 162, 235, 0.5)',
                borderColor: 'rgba(54, 162, 235, 1)',
                borderWidth: 1,
                stack: 'Mujeres'
            },
            {
                label: 'Hombres - Con menores de 6 años',
                data: [55348, 108065, 29550, 82570, 78299, 38240],
                backgroundColor: 'rgba(255, 206, 86, 0.5)',
                borderColor: 'rgba(255, 206, 86, 1)',
                borderWidth: 1,
                stack: 'Hombres'
            },
            {
                label: 'Hombres - Sin menores de 6 años',
                data: [250877, 420335, 98635, 269906, 368324, 183890],
                backgroundColor: 'rgba(75, 192, 192, 0.5)',
                borderColor: 'rgba(75, 192, 192, 1)',
                borderWidth: 1,
                stack: 'Hombres'
            }
        ]
    };

    const options = {
        responsive: true,
        plugins: {
            legend: {
                position: 'top',
            },
            title: {
                display: true,
                text: 'Distribución de gastos por concepto, género y presencia de menores de 6 años'
            },
            annotation: {
                annotations: {
                    label1: {
                        type: 'label',
                        content: ['Hombres'],
                        position: 'start',
                        xValue: -100000,
                        yValue: 0,
                        xAdjust: -50,
                        yAdjust: -20,
                        backgroundColor: 'rgba(255, 99, 132, 0.25)',
                        font: {
                            size: 14,
                            weight: 'bold'
                        }
                    },
                    label2: {
                        type: 'label',
                        content: ['Mujeres'],
                        position: 'start',
                        xValue: 1600000,
                        yValue: 0,
                        xAdjust: 50,
                        yAdjust: -20,
                        backgroundColor: 'rgba(54, 162, 235, 0.25)',
                        font: {
                            size: 14,
                            weight: 'bold'
                        }
                    }
                }
            },
            tooltip: {
                callbacks: {
                    label: function (tooltipItem) {
                        let label = tooltipItem.dataset.label || '';
                        if (label) {
                            label += ': ';
                        }
                        label += Math.abs(tooltipItem.raw);
                        return label;
                    }
                }
            }
        },
        indexAxis: 'y',
        scales: {
            x: {
                stacked: true,
                title: {
                    display: true,
                    text: 'Millones de pesos a precios corrientes'
                }
            },
            y: {
                stacked: true,
                title: {
                    display: true,
                    text: 'Concepto'
                }
            }
        }
    };

    new Chart(ctx, {
        type: 'bar',
        data: data,
        options: options
    });
});


//grafico grande 
document.addEventListener('DOMContentLoaded', function () {
    const dataAnual = {
        "name": "anual",
        "children": [
            {
                "name": "2003",
                "children": [
                    {
                        "name": "alimentos",
                        "children": [
                            {
                                "name": "Mujeres",
                                "value": 359084
                            },
                            {
                                "name": "Hombres",
                                "value": 29829
                            }
                        ]
                    },
                    {
                        "name": "limpieza y mantenimiento",
                        "children": [
                            {
                                "name": "Limpieza",
                                "children": [
                                    {
                                        "name": "Mujeres",
                                        "value": 256716
                                    },
                                    {
                                        "name": "Hombres",
                                        "value": 48447
                                    }
                                ]
                            },
                            {
                                "name": "Mantenimiento",
                                "children": [
                                    {
                                        "name": "Mujeres",
                                        "value": 1611
                                    },
                                    {
                                        "name": "Hombres",
                                        "value": 17895
                                    }
                                ]
                            }
                        ]
                    },
                    {
                        "name": "limpieza y cuidado de la ropa y calzado",
                        "children": [
                            {
                                "name": "Mujeres",
                                "value": 150429
                            },
                            {
                                "name": "Hombres",
                                "value": 20267
                            }
                        ]
                    },
                    {
                        "name": "compras y administración del hogar",
                        "children": [
                            {
                                "name": "compras de bienes y servicios",
                                "children": [
                                    {
                                        "name": "Mujeres",
                                        "value": 61972
                                    },
                                    {
                                        "name": "Hombres",
                                        "value": 29479
                                    }
                                ]
                            },
                            {
                                "name": "administración del hogar",
                                "children": [
                                    {
                                        "name": "Mujeres",
                                        "value": 84877
                                    },
                                    {
                                        "name": "Hombres",
                                        "value": 56600
                                    }
                                ]
                            }
                        ]
                    },
                    {
                        "name": "cuidados y apoyo",
                        "children": [
                            {
                                "name": "cuidado general, ayuda y apoyo escolar",
                                "children": [
                                    {
                                        "name": "Mujeres",
                                        "value": 257819
                                    },
                                    {
                                        "name": "Hombres",
                                        "value": 75855
                                    }
                                ]
                            },
                            {
                                "name": "Cuidados de salud",
                                "children": [
                                    {
                                        "name": "Cuidados temporales",
                                        "children": [
                                            {
                                                "name": "Mujeres",
                                                "value": 8830
                                            },
                                            {
                                                "name": "Hombres",
                                                "value": 4245
                                            }
                                        ]
                                    },
                                    {
                                        "name": "Cuidados especializados",
                                        "children": [
                                            {
                                                "name": "Mujeres",
                                                "value": 14004
                                            },
                                            {
                                                "name": "Hombres",
                                                "value": 4889
                                            }
                                        ]
                                    }
                                ]
                            }
                        ]
                    },
                    {
                        "name": "ayuda a otros hogares y trabajo voluntario",
                        "children": [
                            {
                                "name": "Ayuda a otros hogares",
                                "children": [
                                    {
                                        "name": "Servicios domésticos no remunerados",
                                        "children": [
                                            {
                                                "name": "Mujeres",
                                                "value": 9536
                                            },
                                            {
                                                "name": "Hombres",
                                                "value": 4141
                                            }
                                        ]
                                    },
                                    {
                                        "name": "Cuidado y apoyo a personas",
                                        "children": [
                                            {
                                                "name": "Mujeres",
                                                "value": 13796
                                            },
                                            {
                                                "name": "Hombres",
                                                "value": 5150
                                            }
                                        ]
                                    }
                                ]
                            },
                            {
                                "name": "Servicios comunitarios y voluntarios organizados",
                                "children": []
                            }
                        ]
                    }
                ]
            },
            {
                "name": "2004",
                "children": [
                  {
                    "name": "alimentos",
                    "children": [
                      {
                        "name": "Mujeres",
                        "value": 389827
                      },
                      {
                        "name": "Hombres",
                        "value": 36624
                      }
                    ]
                  },
                  {
                    "name": "limpieza y mantenimiento",
                    "children": [
                      {
                        "name": "Limpieza",
                        "children": [
                          {
                            "name": "Mujeres",
                            "value": 274923
                          },
                          {
                            "name": "Hombres",
                            "value": 54018
                          }
                        ]
                      },
                      {
                        "name": "Mantenimiento",
                        "children": [
                          {
                            "name": "Mujeres",
                            "value": 1968
                          },
                          {
                            "name": "Hombres",
                            "value": 22039
                          }
                        ]
                      }
                    ]
                  },
                  {
                    "name": "limpieza y cuidado de la ropa y calzado",
                    "children": [
                      {
                        "name": "Mujeres",
                        "value": 159904
                      },
                      {
                        "name": "Hombres",
                        "value": 22826
                      }
                    ]
                  },
                  {
                    "name": "compras y administración del hogar",
                    "children": [
                      {
                        "name": "compras de bienes y servicios",
                        "children": [
                          {
                            "name": "Mujeres",
                            "value": 65373
                          },
                          {
                            "name": "Hombres",
                            "value": 32197
                          }
                        ]
                      },
                      {
                        "name": "administración del hogar",
                        "children": [
                          {
                            "name": "Mujeres",
                            "value": 87025
                          },
                          {
                            "name": "Hombres",
                            "value": 59407
                          }
                        ]
                      }
                    ]
                  },
                  {
                    "name": "cuidados y apoyo",
                    "children": [
                      {
                        "name": "cuidado general, ayuda y apoyo escolar",
                        "children": [
                          {
                            "name": "Mujeres",
                            "value": 290957
                          },
                          {
                            "name": "Hombres",
                            "value": 85814
                          }
                        ]
                      },
                      {
                        "name": "Cuidados de salud",
                        "children": [
                          {
                            "name": "Cuidados temporales",
                            "children": [
                              {
                                "name": "Mujeres",
                                "value": 12297
                              },
                              {
                                "name": "Hombres",
                                "value": 5062
                              }
                            ]
                          },
                          {
                            "name": "Cuidados especializados",
                            "children": [
                              {
                                "name": "Mujeres",
                                "value": 16482
                              },
                              {
                                "name": "Hombres",
                                "value": 6101
                              }
                            ]
                          }
                        ]
                      }
                    ]
                  },
                  {
                    "name": "ayuda a otros hogares y trabajo voluntario",
                    "children": [
                      {
                        "name": "Ayuda a otros hogares",
                        "children": [
                          {
                            "name": "Servicios domésticos no remunerados",
                            "children": [
                              {
                                "name": "Mujeres",
                                "value": 10694
                              },
                              {
                                "name": "Hombres",
                                "value": 4375
                              }
                            ]
                          },
                          {
                            "name": "Cuidado y apoyo a personas",
                            "children": [
                              {
                                "name": "Mujeres",
                                "value": 19121
                              },
                              {
                                "name": "Hombres",
                                "value": 6264
                              }
                            ]
                          }
                        ]
                      },
                      {
                        "name": "Servicios comunitarios y voluntarios organizados",
                        "children": []
                      }
                    ]
                  }
                ]
              },    
              {
                "name": "2005",
                "children": [
                  {
                    "name": "alimentos",
                    "children": [
                      {
                        "name": "Mujeres",
                        "value": 449255
                      },
                      {
                        "name": "Hombres",
                        "value": 46191
                      }
                    ]
                  },
                  {
                    "name": "limpieza y mantenimiento",
                    "children": [
                      {
                        "name": "Limpieza",
                        "children": [
                          {
                            "name": "Mujeres",
                            "value": 290671
                          },
                          {
                            "name": "Hombres",
                            "value": 61441
                          }
                        ]
                      },
                      {
                        "name": "Mantenimiento",
                        "children": [
                          {
                            "name": "Mujeres",
                            "value": 2004
                          },
                          {
                            "name": "Hombres",
                            "value": 23110
                          }
                        ]
                      }
                    ]
                  },
                  {
                    "name": "limpieza y cuidado de la ropa y calzado",
                    "children": [
                      {
                        "name": "Mujeres",
                        "value": 167327
                      },
                      {
                        "name": "Hombres",
                        "value": 24924
                      }
                    ]
                  },
                  {
                    "name": "compras y administración del hogar",
                    "children": [
                      {
                        "name": "compras de bienes y servicios",
                        "children": [
                          {
                            "name": "Mujeres",
                            "value": 68323
                          },
                          {
                            "name": "Hombres",
                            "value": 35367
                          }
                        ]
                      },
                      {
                        "name": "administración del hogar",
                        "children": [
                          {
                            "name": "Mujeres",
                            "value": 88314
                          },
                          {
                            "name": "Hombres",
                            "value": 62832
                          }
                        ]
                      }
                    ]
                  },
                  {
                    "name": "cuidados y apoyo",
                    "children": [
                      {
                        "name": "cuidado general, ayuda y apoyo escolar",
                        "children": [
                          {
                            "name": "Mujeres",
                            "value": 312085
                          },
                          {
                            "name": "Hombres",
                            "value": 94786
                          }
                        ]
                      },
                      {
                        "name": "Cuidados de salud",
                        "children": [
                          {
                            "name": "Cuidados temporales",
                            "children": [
                              {
                                "name": "Mujeres",
                                "value": 16354
                              },
                              {
                                "name": "Hombres",
                                "value": 5863
                              }
                            ]
                          },
                          {
                            "name": "Cuidados especializados",
                            "children": [
                              {
                                "name": "Mujeres",
                                "value": 23521
                              },
                              {
                                "name": "Hombres",
                                "value": 8531
                              }
                            ]
                          }
                        ]
                      }
                    ]
                  },
                  {
                    "name": "ayuda a otros hogares y trabajo voluntario",
                    "children": [
                      {
                        "name": "Ayuda a otros hogares",
                        "children": [
                          {
                            "name": "Servicios domésticos no remunerados",
                            "children": [
                              {
                                "name": "Mujeres",
                                "value": 11658
                              },
                              {
                                "name": "Hombres",
                                "value": 4824
                              }
                            ]
                          },
                          {
                            "name": "Cuidado y apoyo a personas",
                            "children": [
                              {
                                "name": "Mujeres",
                                "value": 21538
                              },
                              {
                                "name": "Hombres",
                                "value": 8077
                              }
                            ]
                          }
                        ]
                      },
                      {
                        "name": "Servicios comunitarios y voluntarios organizados",
                        "children": []
                      }
                    ]
                  }
                ]
              },    
              {
                "name": "2006",
                "children": [
                  {
                    "name": "alimentos",
                    "children": [
                      {
                        "name": "Mujeres",
                        "value": 501235
                      },
                      {
                        "name": "Hombres",
                        "value": 54166
                      }
                    ]
                  },
                  {
                    "name": "limpieza y mantenimiento",
                    "children": [
                      {
                        "name": "Limpieza",
                        "children": [
                          {
                            "name": "Mujeres",
                            "value": 306236
                          },
                          {
                            "name": "Hombres",
                            "value": 67986
                          }
                        ]
                      },
                      {
                        "name": "Mantenimiento",
                        "children": [
                          {
                            "name": "Mujeres",
                            "value": 2083
                          },
                          {
                            "name": "Hombres",
                            "value": 24712
                          }
                        ]
                      }
                    ]
                  },
                  {
                    "name": "limpieza y cuidado de la ropa y calzado",
                    "children": [
                      {
                        "name": "Mujeres",
                        "value": 177605
                      },
                      {
                        "name": "Hombres",
                        "value": 27298
                      }
                    ]
                  },
                  {
                    "name": "compras y administración del hogar",
                    "children": [
                      {
                        "name": "compras de bienes y servicios",
                        "children": [
                          {
                            "name": "Mujeres",
                            "value": 70600
                          },
                          {
                            "name": "Hombres",
                            "value": 37457
                          }
                        ]
                      },
                      {
                        "name": "administración del hogar",
                        "children": [
                          {
                            "name": "Mujeres",
                            "value": 89524
                          },
                          {
                            "name": "Hombres",
                            "value": 70348
                          }
                        ]
                      }
                    ]
                  },
                  {
                    "name": "cuidados y apoyo",
                    "children": [
                      {
                        "name": "cuidado general, ayuda y apoyo escolar",
                        "children": [
                          {
                            "name": "Mujeres",
                            "value": 336052
                          },
                          {
                            "name": "Hombres",
                            "value": 100651
                          }
                        ]
                      },
                      {
                        "name": "Cuidados de salud",
                        "children": [
                          {
                            "name": "Cuidados temporales",
                            "children": [
                              {
                                "name": "Mujeres",
                                "value": 18788
                              },
                              {
                                "name": "Hombres",
                                "value": 6649
                              }
                            ]
                          },
                          {
                            "name": "Cuidados especializados",
                            "children": [
                              {
                                "name": "Mujeres",
                                "value": 28102
                              },
                              {
                                "name": "Hombres",
                                "value": 14964
                              }
                            ]
                          }
                        ]
                      }
                    ]
                  },
                  {
                    "name": "ayuda a otros hogares y trabajo voluntario",
                    "children": [
                      {
                        "name": "Ayuda a otros hogares",
                        "children": [
                          {
                            "name": "Servicios domésticos no remunerados",
                            "children": [
                              {
                                "name": "Mujeres",
                                "value": 13081
                              },
                              {
                                "name": "Hombres",
                                "value": 5407
                              }
                            ]
                          },
                          {
                            "name": "Cuidado y apoyo a personas",
                            "children": [
                              {
                                "name": "Mujeres",
                                "value": 24709
                              },
                              {
                                "name": "Hombres",
                                "value": 10644
                              }
                            ]
                          }
                        ]
                      },
                      {
                        "name": "Servicios comunitarios y voluntarios organizados",
                        "children": []
                      }
                    ]
                  }
                ]
              },    
              {
                "name": "2007",
                "children": [
                  {
                    "name": "alimentos",
                    "children": [
                      {
                        "name": "Mujeres",
                        "value": 561297
                      },
                      {
                        "name": "Hombres",
                        "value": 57879
                      }
                    ]
                  },
                  {
                    "name": "limpieza y mantenimiento",
                    "children": [
                      {
                        "name": "Limpieza",
                        "children": [
                          {
                            "name": "Mujeres",
                            "value": 322701
                          },
                          {
                            "name": "Hombres",
                            "value": 73473
                          }
                        ]
                      },
                      {
                        "name": "Mantenimiento",
                        "children": [
                          {
                            "name": "Mujeres",
                            "value": 2067
                          },
                          {
                            "name": "Hombres",
                            "value": 28609
                          }
                        ]
                      }
                    ]
                  },
                  {
                    "name": "limpieza y cuidado de la ropa y calzado",
                    "children": [
                      {
                        "name": "Mujeres",
                        "value": 187686
                      },
                      {
                        "name": "Hombres",
                        "value": 29856
                      }
                    ]
                  },
                  {
                    "name": "compras y administración del hogar",
                    "children": [
                      {
                        "name": "compras de bienes y servicios",
                        "children": [
                          {
                            "name": "Mujeres",
                            "value": 73125
                          },
                          {
                            "name": "Hombres",
                            "value": 39052
                          }
                        ]
                      },
                      {
                        "name": "administración del hogar",
                        "children": [
                          {
                            "name": "Mujeres",
                            "value": 92542
                          },
                          {
                            "name": "Hombres",
                            "value": 70484
                          }
                        ]
                      }
                    ]
                  },
                  {
                    "name": "cuidados y apoyo",
                    "children": [
                      {
                        "name": "cuidado general, ayuda y apoyo escolar",
                        "children": [
                          {
                            "name": "Mujeres",
                            "value": 358475
                          },
                          {
                            "name": "Hombres",
                            "value": 105487
                          }
                        ]
                      },
                      {
                        "name": "Cuidados de salud",
                        "children": [
                          {
                            "name": "Cuidados temporales",
                            "children": [
                              {
                                "name": "Mujeres",
                                "value": 19074
                              },
                              {
                                "name": "Hombres",
                                "value": 6986
                              }
                            ]
                          },
                          {
                            "name": "Cuidados especializados",
                            "children": [
                              {
                                "name": "Mujeres",
                                "value": 29884
                              },
                              {
                                "name": "Hombres",
                                "value": 15263
                              }
                            ]
                          }
                        ]
                      }
                    ]
                  },
                  {
                    "name": "ayuda a otros hogares y trabajo voluntario",
                    "children": [
                      {
                        "name": "Ayuda a otros hogares",
                        "children": [
                          {
                            "name": "Servicios domésticos no remunerados",
                            "children": [
                              {
                                "name": "Mujeres",
                                "value": 14232
                              },
                              {
                                "name": "Hombres",
                                "value": 5796
                              }
                            ]
                          },
                          {
                            "name": "Cuidado y apoyo a personas",
                            "children": [
                              {
                                "name": "Mujeres",
                                "value": 27181
                              },
                              {
                                "name": "Hombres",
                                "value": 11241
                              }
                            ]
                          }
                        ]
                      },
                      {
                        "name": "Servicios comunitarios y voluntarios organizados",
                        "children": []
                      }
                    ]
                  }
                ]
              },    
              {
                "name": "2008",
                "children": [
                  {
                    "name": "alimentos",
                    "children": [
                      {
                        "name": "Mujeres",
                        "value": 533648
                      },
                      {
                        "name": "Hombres",
                        "value": 72663
                      }
                    ]
                  },
                  {
                    "name": "limpieza y mantenimiento",
                    "children": [
                      {
                        "name": "Limpieza",
                        "children": [
                          {
                            "name": "Mujeres",
                            "value": 361442
                          },
                          {
                            "name": "Hombres",
                            "value": 84515
                          }
                        ]
                      },
                      {
                        "name": "Mantenimiento",
                        "children": [
                          {
                            "name": "Mujeres",
                            "value": 3118
                          },
                          {
                            "name": "Hombres",
                            "value": 25536
                          }
                        ]
                      }
                    ]
                  },
                  {
                    "name": "limpieza y cuidado de la ropa y calzado",
                    "children": [
                      {
                        "name": "Mujeres",
                        "value": 196167
                      },
                      {
                        "name": "Hombres",
                        "value": 31194
                      }
                    ]
                  },
                  {
                    "name": "compras y administración del hogar",
                    "children": [
                      {
                        "name": "compras de bienes y servicios",
                        "children": [
                          {
                            "name": "Mujeres",
                            "value": 79378
                          },
                          {
                            "name": "Hombres",
                            "value": 45109
                          }
                        ]
                      },
                      {
                        "name": "administración del hogar",
                        "children": [
                          {
                            "name": "Mujeres",
                            "value": 77669
                          },
                          {
                            "name": "Hombres",
                            "value": 63980
                          }
                        ]
                      }
                    ]
                  },
                  {
                    "name": "cuidados y apoyo",
                    "children": [
                      {
                        "name": "cuidado general, ayuda y apoyo escolar",
                        "children": [
                          {
                            "name": "Mujeres",
                            "value": 350382
                          },
                          {
                            "name": "Hombres",
                            "value": 109089
                          }
                        ]
                      },
                      {
                        "name": "Cuidados de salud",
                        "children": [
                          {
                            "name": "Cuidados temporales",
                            "children": [
                              {
                                "name": "Mujeres",
                                "value": 16189
                              },
                              {
                                "name": "Hombres",
                                "value": 12702
                              }
                            ]
                          },
                          {
                            "name": "Cuidados especializados",
                            "children": [
                              {
                                "name": "Mujeres",
                                "value": 28447
                              },
                              {
                                "name": "Hombres",
                                "value": 12996
                              }
                            ]
                          }
                        ]
                      }
                    ]
                  },
                  {
                    "name": "ayuda a otros hogares y trabajo voluntario",
                    "children": [
                      {
                        "name": "Ayuda a otros hogares",
                        "children": [
                          {
                            "name": "Servicios domésticos no remunerados",
                            "children": [
                              {
                                "name": "Mujeres",
                                "value": 11353
                              },
                              {
                                "name": "Hombres",
                                "value": 6270
                              }
                            ]
                          },
                          {
                            "name": "Cuidado y apoyo a personas",
                            "children": [
                              {
                                "name": "Mujeres",
                                "value": 3667
                              },
                              {
                                "name": "Hombres",
                                "value": 1268
                              }
                            ]
                          }
                        ]
                      },
                      {
                        "name": "Servicios comunitarios y voluntarios organizados",
                        "children": []
                      }
                    ]
                  }
                ]
              },    
              {
                "name": "2009",
                "children": [
                  {
                    "name": "alimentos",
                    "children": [
                      {
                        "name": "Mujeres",
                        "value": 521381
                      },
                      {
                        "name": "Hombres",
                        "value": 77837
                      }
                    ]
                  },
                  {
                    "name": "limpieza y mantenimiento",
                    "children": [
                      {
                        "name": "Limpieza",
                        "children": [
                          {
                            "name": "Mujeres",
                            "value": 354203
                          },
                          {
                            "name": "Hombres",
                            "value": 88318
                          }
                        ]
                      },
                      {
                        "name": "Mantenimiento",
                        "children": [
                          {
                            "name": "Mujeres",
                            "value": 3674
                          },
                          {
                            "name": "Hombres",
                            "value": 28353
                          }
                        ]
                      }
                    ]
                  },
                  {
                    "name": "limpieza y cuidado de la ropa y calzado",
                    "children": [
                      {
                        "name": "Mujeres",
                        "value": 185916
                      },
                      {
                        "name": "Hombres",
                        "value": 31648
                      }
                    ]
                  },
                  {
                    "name": "compras y administración del hogar",
                    "children": [
                      {
                        "name": "compras de bienes y servicios",
                        "children": [
                          {
                            "name": "Mujeres",
                            "value": 74480
                          },
                          {
                            "name": "Hombres",
                            "value": 44386
                          }
                        ]
                      },
                      {
                        "name": "administración del hogar",
                        "children": [
                          {
                            "name": "Mujeres",
                            "value": 69535
                          },
                          {
                            "name": "Hombres",
                            "value": 61156
                          }
                        ]
                      }
                    ]
                  },
                  {
                    "name": "cuidados y apoyo",
                    "children": [
                      {
                        "name": "cuidado general, ayuda y apoyo escolar",
                        "children": [
                          {
                            "name": "Mujeres",
                            "value": 368615
                          },
                          {
                            "name": "Hombres",
                            "value": 109089
                          }
                        ]
                      },
                      {
                        "name": "Cuidados de salud",
                        "children": [
                          {
                            "name": "Cuidados temporales",
                            "children": [
                              {
                                "name": "Mujeres",
                                "value": 19345
                              },
                              {
                                "name": "Hombres",
                                "value": 9662
                              }
                            ]
                          },
                          {
                            "name": "Cuidados especializados",
                            "children": [
                              {
                                "name": "Mujeres",
                                "value": 30189
                              },
                              {
                                "name": "Hombres",
                                "value": 14041
                              }
                            ]
                          }
                        ]
                      }
                    ]
                  },
                  {
                    "name": "ayuda a otros hogares y trabajo voluntario",
                    "children": [
                      {
                        "name": "Ayuda a otros hogares",
                        "children": [
                          {
                            "name": "Servicios domésticos no remunerados",
                            "children": [
                              {
                                "name": "Mujeres",
                                "value": 10380
                              },
                              {
                                "name": "Hombres",
                                "value": 6250
                              }
                            ]
                          },
                          {
                            "name": "Cuidado y apoyo a personas",
                            "children": [
                              {
                                "name": "Mujeres",
                                "value": 2826
                              },
                              {
                                "name": "Hombres",
                                "value": 1004
                              }
                            ]
                          }
                        ]
                      },
                      {
                        "name": "Servicios comunitarios y voluntarios organizados",
                        "children": []
                      }
                    ]
                  }
                ]
              },    
              {
                "name": "2010",
                "children": [
                  {
                    "name": "alimentos",
                    "children": [
                      {
                        "name": "Mujeres",
                        "value": 648762
                      },
                      {
                        "name": "Hombres",
                        "value": 79995
                      }
                    ]
                  },
                  {
                    "name": "limpieza y mantenimiento",
                    "children": [
                      {
                        "name": "Limpieza",
                        "children": [
                          {
                            "name": "Mujeres",
                            "value": 431888
                          },
                          {
                            "name": "Hombres",
                            "value": 102848
                          }
                        ]
                      },
                      {
                        "name": "Mantenimiento",
                        "children": [
                          {
                            "name": "Mujeres",
                            "value": 4372
                          },
                          {
                            "name": "Hombres",
                            "value": 27342
                          }
                        ]
                      }
                    ]
                  },
                  {
                    "name": "limpieza y cuidado de la ropa y calzado",
                    "children": [
                      {
                        "name": "Mujeres",
                        "value": 218848
                      },
                      {
                        "name": "Hombres",
                        "value": 37051
                      }
                    ]
                  },
                  {
                    "name": "compras y administración del hogar",
                    "children": [
                      {
                        "name": "compras de bienes y servicios",
                        "children": [
                          {
                            "name": "Mujeres",
                            "value": 79947
                          },
                          {
                            "name": "Hombres",
                            "value": 54664
                          }
                        ]
                      },
                      {
                        "name": "administración del hogar",
                        "children": [
                          {
                            "name": "Mujeres",
                            "value": 91339
                          },
                          {
                            "name": "Hombres",
                            "value": 76250
                          }
                        ]
                      }
                    ]
                  },
                  {
                    "name": "cuidados y apoyo",
                    "children": [
                      {
                        "name": "cuidado general, ayuda y apoyo escolar",
                        "children": [
                          {
                            "name": "Mujeres",
                            "value": 387036
                          },
                          {
                            "name": "Hombres",
                            "value": 114951
                          }
                        ]
                      },
                      {
                        "name": "Cuidados de salud",
                        "children": [
                          {
                            "name": "Cuidados temporales",
                            "children": [
                              {
                                "name": "Mujeres",
                                "value": 20592
                              },
                              {
                                "name": "Hombres",
                                "value": 12758
                              }
                            ]
                          },
                          {
                            "name": "Cuidados especializados",
                            "children": [
                              {
                                "name": "Mujeres",
                                "value": 32393
                              },
                              {
                                "name": "Hombres",
                                "value": 18423
                              }
                            ]
                          }
                        ]
                      }
                    ]
                  },
                  {
                    "name": "ayuda a otros hogares y trabajo voluntario",
                    "children": [
                      {
                        "name": "Ayuda a otros hogares",
                        "children": [
                          {
                            "name": "Servicios domésticos no remunerados",
                            "children": [
                              {
                                "name": "Mujeres",
                                "value": 10890
                              },
                              {
                                "name": "Hombres",
                                "value": 5264
                              }
                            ]
                          },
                          {
                            "name": "Cuidado y apoyo a personas",
                            "children": [
                              {
                                "name": "Mujeres",
                                "value": 2748
                              },
                              {
                                "name": "Hombres",
                                "value": 1493
                              }
                            ]
                          }
                        ]
                      }
                    ]
                  },
                  {
                    "name": "Servicios comunitarios y voluntarios organizados",
                    "children": [
                      {
                        "name": "Mujeres",
                        "value": 13515
                      },
                      {
                        "name": "Hombres",
                        "value": 16620
                      }
                    ]
                  }
                ]
              },
              {
                "name": "2011",
                "children": [
                  {
                    "name": "alimentos",
                    "children": [
                      {
                        "name": "Mujeres",
                        "value": 735830
                      },
                      {
                        "name": "Hombres",
                        "value": 94240
                      }
                    ]
                  },
                  {
                    "name": "limpieza y mantenimiento a la vivienda",
                    "children": [
                      {
                        "name": "Mujeres",
                        "value": 500498
                      },
                      {
                        "name": "Hombres",
                        "value": 165191
                      },
                      {
                        "name": "Limpieza",
                        "children": [
                          {
                            "name": "Mujeres",
                            "value": 493346
                          },
                          {
                            "name": "Hombres",
                            "value": 125081
                          }
                        ]
                      },
                      {
                        "name": "Mantenimiento",
                        "children": [
                          {
                            "name": "Mujeres",
                            "value": 7152
                          },
                          {
                            "name": "Hombres",
                            "value": 40110
                          }
                        ]
                      }
                    ]
                  },
                  {
                    "name": "limpieza y cuidado de la ropa y calzado",
                    "children": [
                      {
                        "name": "Mujeres",
                        "value": 248556
                      },
                      {
                        "name": "Hombres",
                        "value": 45821
                      }
                    ]
                  },
                  {
                    "name": "compras y administración del hogar",
                    "children": [
                      {
                        "name": "Mujeres",
                        "value": 191366
                      },
                      {
                        "name": "Hombres",
                        "value": 157953
                      },
                      {
                        "name": "Compras de bienes y servicios",
                        "children": [
                          {
                            "name": "Mujeres",
                            "value": 91165
                          },
                          {
                            "name": "Hombres",
                            "value": 73542
                          }
                        ]
                      },
                      {
                        "name": "Administración del hogar",
                        "children": [
                          {
                            "name": "Mujeres",
                            "value": 100201
                          },
                          {
                            "name": "Hombres",
                            "value": 84411
                          }
                        ]
                      }
                    ]
                  },
                  {
                    "name": "cuidados y apoyo",
                    "children": [
                      {
                        "name": "Mujeres",
                        "value": 510961
                      },
                      {
                        "name": "Hombres",
                        "value": 181129
                      },
                      {
                        "name": "Cuidado general, ayuda y apoyo escolar",
                        "children": [
                          {
                            "name": "Mujeres",
                            "value": 434093
                          },
                          {
                            "name": "Hombres",
                            "value": 131541
                          }
                        ]
                      },
                      {
                        "name": "Cuidados de salud",
                        "children": [
                          {
                            "name": "Mujeres",
                            "value": 76719
                          },
                          {
                            "name": "Hombres",
                            "value": 49206
                          },
                          {
                            "name": "Cuidados temporales",
                            "children": [
                              {
                                "name": "Mujeres",
                                "value": 27682
                              },
                              {
                                "name": "Hombres",
                                "value": 13447
                              }
                            ]
                          },
                          {
                            "name": "Cuidados especializados",
                            "children": [
                              {
                                "name": "Mujeres",
                                "value": 49037
                              },
                              {
                                "name": "Hombres",
                                "value": 35759
                              }
                            ]
                          }
                        ]
                      }
                    ]
                  },
                  {
                    "name": "ayuda a otros hogares y trabajo voluntario",
                    "children": [
                      {
                        "name": "Mujeres",
                        "value": 44225
                      },
                      {
                        "name": "Hombres",
                        "value": 39192
                      },
                      {
                        "name": "Ayuda a otros hogares",
                        "children": [
                          {
                            "name": "Mujeres",
                            "value": 37347
                          },
                          {
                            "name": "Hombres",
                            "value": 27569
                          }
                        ]
                      },
                      {
                        "name": "Servicios domésticos no remunerados",
                        "children": [
                          {
                            "name": "Mujeres",
                            "value": 10995
                          },
                          {
                            "name": "Hombres",
                            "value": 6940
                          }
                        ]
                      },
                      {
                        "name": "Cuidado y apoyo a personas",
                        "children": [
                          {
                            "name": "Mujeres",
                            "value": 2883
                          },
                          {
                            "name": "Hombres",
                            "value": 1683
                          }
                        ]
                      }
                    ]
                  }
                ]
              },
              {
                "name": "2012",
                "children": [
                  {
                    "name": "alimentos",
                    "children": [
                      {
                        "name": "Mujeres",
                        "value": 769086
                      },
                      {
                        "name": "Hombres",
                        "value": 107466
                      }
                    ]
                  },
                  {
                    "name": "limpieza y mantenimiento a la vivienda",
                    "children": [
                      {
                        "name": "Mujeres",
                        "value": 529503
                      },
                      {
                        "name": "Hombres",
                        "value": 184179
                      },
                      {
                        "name": "Limpieza",
                        "children": [
                          {
                            "name": "Mujeres",
                            "value": 519587
                          },
                          {
                            "name": "Hombres",
                            "value": 135938
                          }
                        ]
                      },
                      {
                        "name": "Mantenimiento",
                        "children": [
                          {
                            "name": "Mujeres",
                            "value": 9916
                          },
                          {
                            "name": "Hombres",
                            "value": 48241
                          }
                        ]
                      }
                    ]
                  },
                  {
                    "name": "limpieza y cuidado de la ropa y calzado",
                    "children": [
                      {
                        "name": "Mujeres",
                        "value": 267573
                      },
                      {
                        "name": "Hombres",
                        "value": 53888
                      }
                    ]
                  },
                  {
                    "name": "compras y administración del hogar",
                    "children": [
                      {
                        "name": "Mujeres",
                        "value": 208151
                      },
                      {
                        "name": "Hombres",
                        "value": 170026
                      },
                      {
                        "name": "Compras de bienes y servicios",
                        "children": [
                          {
                            "name": "Mujeres",
                            "value": 98000
                          },
                          {
                            "name": "Hombres",
                            "value": 75794
                          }
                        ]
                      },
                      {
                        "name": "Administración del hogar",
                        "children": [
                          {
                            "name": "Mujeres",
                            "value": 110151
                          },
                          {
                            "name": "Hombres",
                            "value": 94232
                          }
                        ]
                      }
                    ]
                  },
                  {
                    "name": "cuidados y apoyo",
                    "children": [
                      {
                        "name": "Mujeres",
                        "value": 547792
                      },
                      {
                        "name": "Hombres",
                        "value": 190054
                      },
                      {
                        "name": "Cuidado general, ayuda y apoyo escolar",
                        "children": [
                          {
                            "name": "Mujeres",
                            "value": 463289
                          },
                          {
                            "name": "Hombres",
                            "value": 144775
                          }
                        ]
                      },
                      {
                        "name": "Cuidados de salud",
                        "children": [
                          {
                            "name": "Mujeres",
                            "value": 84604
                          },
                          {
                            "name": "Hombres",
                            "value": 45279
                          },
                          {
                            "name": "Cuidados temporales",
                            "children": [
                              {
                                "name": "Mujeres",
                                "value": 31897
                              },
                              {
                                "name": "Hombres",
                                "value": 13784
                              }
                            ]
                          },
                          {
                            "name": "Cuidados especializados",
                            "children": [
                              {
                                "name": "Mujeres",
                                "value": 52707
                              },
                              {
                                "name": "Hombres",
                                "value": 31495
                              }
                            ]
                          }
                        ]
                      }
                    ]
                  },
                  {
                    "name": "ayuda a otros hogares y trabajo voluntario",
                    "children": [
                      {
                        "name": "Mujeres",
                        "value": 47224
                      },
                      {
                        "name": "Hombres",
                        "value": 40435
                      },
                      {
                        "name": "Ayuda a otros hogares",
                        "children": [
                          {
                            "name": "Mujeres",
                            "value": 40224
                          },
                          {
                            "name": "Hombres",
                            "value": 30567
                          }
                        ]
                      },
                      {
                        "name": "Servicios domésticos no remunerados",
                        "children": [
                          {
                            "name": "Mujeres",
                            "value": 11126
                          },
                          {
                            "name": "Hombres",
                            "value": 7583
                          }
                        ]
                      },
                      {
                        "name": "Cuidado y apoyo a personas",
                        "children": [
                          {
                            "name": "Mujeres",
                            "value": 2874
                          },
                          {
                            "name": "Hombres",
                            "value": 1285
                          }
                        ]
                      }
                    ]
                  }
                ]
              },
              {
                "name": "2013",
                "children": [
                  {
                    "name": "alimentos",
                    "children": [
                      {
                        "name": "Mujeres",
                        "value": 806139
                      },
                      {
                        "name": "Hombres",
                        "value": 106491
                      }
                    ]
                  },
                  {
                    "name": "limpieza y mantenimiento a la vivienda",
                    "children": [
                      {
                        "name": "Mujeres",
                        "value": 555942
                      },
                      {
                        "name": "Hombres",
                        "value": 188022
                      },
                      {
                        "name": "Limpieza",
                        "children": [
                          {
                            "name": "Mujeres",
                            "value": 543036
                          },
                          {
                            "name": "Hombres",
                            "value": 142476
                          }
                        ]
                      },
                      {
                        "name": "Mantenimiento",
                        "children": [
                          {
                            "name": "Mujeres",
                            "value": 12906
                          },
                          {
                            "name": "Hombres",
                            "value": 45546
                          }
                        ]
                      }
                    ]
                  },
                  {
                    "name": "limpieza y cuidado de la ropa y calzado",
                    "children": [
                      {
                        "name": "Mujeres",
                        "value": 274845
                      },
                      {
                        "name": "Hombres",
                        "value": 60773
                      }
                    ]
                  },
                  {
                    "name": "compras y administración del hogar",
                    "children": [
                      {
                        "name": "Mujeres",
                        "value": 223298
                      },
                      {
                        "name": "Hombres",
                        "value": 180179
                      },
                      {
                        "name": "Compras de bienes y servicios",
                        "children": [
                          {
                            "name": "Mujeres",
                            "value": 107348
                          },
                          {
                            "name": "Hombres",
                            "value": 76889
                          }
                        ]
                      },
                      {
                        "name": "Administración del hogar",
                        "children": [
                          {
                            "name": "Mujeres",
                            "value": 115950
                          },
                          {
                            "name": "Hombres",
                            "value": 103290
                          }
                        ]
                      }
                    ]
                  },
                  {
                    "name": "cuidados y apoyo",
                    "children": [
                      {
                        "name": "Mujeres",
                        "value": 575425
                      },
                      {
                        "name": "Hombres",
                        "value": 201797
                      },
                      {
                        "name": "Cuidado general, ayuda y apoyo escolar",
                        "children": [
                          {
                            "name": "Mujeres",
                            "value": 485537
                          },
                          {
                            "name": "Hombres",
                            "value": 151283
                          }
                        ]
                      },
                      {
                        "name": "Cuidados de salud",
                        "children": [
                          {
                            "name": "Mujeres",
                            "value": 89923
                          },
                          {
                            "name": "Hombres",
                            "value": 50514
                          },
                          {
                            "name": "Cuidados temporales",
                            "children": [
                              {
                                "name": "Mujeres",
                                "value": 34446
                              },
                              {
                                "name": "Hombres",
                                "value": 15219
                              }
                            ]
                          },
                          {
                            "name": "Cuidados especializados",
                            "children": [
                              {
                                "name": "Mujeres",
                                "value": 55477
                              },
                              {
                                "name": "Hombres",
                                "value": 35295
                              }
                            ]
                          }
                        ]
                      }
                    ]
                  },
                  {
                    "name": "ayuda a otros hogares y trabajo voluntario",
                    "children": [
                      {
                        "name": "Mujeres",
                        "value": 51730
                      },
                      {
                        "name": "Hombres",
                        "value": 46489
                      },
                      {
                        "name": "Ayuda a otros hogares",
                        "children": [
                          {
                            "name": "Mujeres",
                            "value": 44207
                          },
                          {
                            "name": "Hombres",
                            "value": 33427
                          }
                        ]
                      },
                      {
                        "name": "Servicios domésticos no remunerados",
                        "children": [
                          {
                            "name": "Mujeres",
                            "value": 11218
                          },
                          {
                            "name": "Hombres",
                            "value": 8487
                          }
                        ]
                      },
                      {
                        "name": "Cuidado y apoyo a personas",
                        "children": [
                          {
                            "name": "Mujeres",
                            "value": 3305
                          },
                          {
                            "name": "Hombres",
                            "value": 1575
                          }
                        ]
                      }
                    ]
                  }
                ]
              },
              {
                "name": "2014",
                "children": [
                  {
                    "name": "alimentos",
                    "children": [
                      {
                        "name": "Mujeres",
                        "value": 835174
                      },
                      {
                        "name": "Hombres",
                        "value": 93385
                      }
                    ]
                  },
                  {
                    "name": "limpieza y mantenimiento",
                    "children": [
                      {
                        "name": "Limpieza",
                        "children": [
                          {
                            "name": "Mujeres",
                            "value": 567261
                          },
                          {
                            "name": "Hombres",
                            "value": 150943
                          }
                        ]
                      },
                      {
                        "name": "Mantenimiento",
                        "children": [
                          {
                            "name": "Mujeres",
                            "value": 12164
                          },
                          {
                            "name": "Hombres",
                            "value": 49975
                          }
                        ]
                      }
                    ]
                  },
                  {
                    "name": "limpieza y cuidado de la ropa y calzado",
                    "children": [
                      {
                        "name": "Mujeres",
                        "value": 284437
                      },
                      {
                        "name": "Hombres",
                        "value": 64183
                      }
                    ]
                  },
                  {
                    "name": "compras y administración del hogar",
                    "children": [
                      {
                        "name": "compras de bienes y servicios",
                        "children": [
                          {
                            "name": "Mujeres",
                            "value": 115514
                          },
                          {
                            "name": "Hombres",
                            "value": 81750
                          }
                        ]
                      },
                      {
                        "name": "administración del hogar",
                        "children": [
                          {
                            "name": "Mujeres",
                            "value": 121278
                          },
                          {
                            "name": "Hombres",
                            "value": 101293
                          }
                        ]
                      }
                    ]
                  },
                  {
                    "name": "cuidados y apoyo",
                    "children": [
                      {
                        "name": "cuidado general, ayuda y apoyo escolar",
                        "children": [
                          {
                            "name": "Mujeres",
                            "value": 500678
                          },
                          {
                            "name": "Hombres",
                            "value": 149012
                          }
                        ]
                      },
                      {
                        "name": "Cuidados de salud",
                        "children": [
                          {
                            "name": "Cuidados temporales",
                            "children": [
                              {
                                "name": "Mujeres",
                                "value": 35364
                              },
                              {
                                "name": "Hombres",
                                "value": 16043
                              }
                            ]
                          },
                          {
                            "name": "Cuidados especializados",
                            "children": [
                              {
                                "name": "Mujeres",
                                "value": 60330
                              },
                              {
                                "name": "Hombres",
                                "value": 39481
                              }
                            ]
                          }
                        ]
                      }
                    ]
                  },
                  {
                    "name": "ayuda a otros hogares y trabajo voluntario",
                    "children": [
                      {
                        "name": "Ayuda a otros hogares",
                        "children": [
                          {
                            "name": "Servicios domésticos no remunerados",
                            "children": [
                              {
                                "name": "Mujeres",
                                "value": 12876
                              },
                              {
                                "name": "Hombres",
                                "value": 7859
                              }
                            ]
                          },
                          {
                            "name": "Cuidado y apoyo a personas",
                            "children": [
                              {
                                "name": "Mujeres",
                                "value": 2876
                              },
                              {
                                "name": "Hombres",
                                "value": 1807
                              }
                            ]
                          }
                        ]
                      },
                      {
                        "name": "Servicios comunitarios y voluntarios organizados",
                        "children": []
                      }
                    ]
                  }
                ]
              },    
              {
                "name": "2015",
                "children": [
                  {
                    "name": "alimentos",
                    "children": [
                      {
                        "name": "Mujeres",
                        "value": 850504
                      },
                      {
                        "name": "Hombres",
                        "value": 103752
                      }
                    ]
                  },
                  {
                    "name": "limpieza y mantenimiento",
                    "children": [
                      {
                        "name": "Limpieza",
                        "children": [
                          {
                            "name": "Mujeres",
                            "value": 575597
                          },
                          {
                            "name": "Hombres",
                            "value": 160780
                          }
                        ]
                      },
                      {
                        "name": "Mantenimiento",
                        "children": [
                          {
                            "name": "Mujeres",
                            "value": 12445
                          },
                          {
                            "name": "Hombres",
                            "value": 49517
                          }
                        ]
                      }
                    ]
                  },
                  {
                    "name": "limpieza y cuidado de la ropa y calzado",
                    "children": [
                      {
                        "name": "Mujeres",
                        "value": 289774
                      },
                      {
                        "name": "Hombres",
                        "value": 66343
                      }
                    ]
                  },
                  {
                    "name": "compras y administración del hogar",
                    "children": [
                      {
                        "name": "compras de bienes y servicios",
                        "children": [
                          {
                            "name": "Mujeres",
                            "value": 118894
                          },
                          {
                            "name": "Hombres",
                            "value": 84210
                          }
                        ]
                      },
                      {
                        "name": "administración del hogar",
                        "children": [
                          {
                            "name": "Mujeres",
                            "value": 122992
                          },
                          {
                            "name": "Hombres",
                            "value": 103084
                          }
                        ]
                      }
                    ]
                  },
                  {
                    "name": "cuidados y apoyo",
                    "children": [
                      {
                        "name": "cuidado general, ayuda y apoyo escolar",
                        "children": [
                          {
                            "name": "Mujeres",
                            "value": 510822
                          },
                          {
                            "name": "Hombres",
                            "value": 155336
                          }
                        ]
                      },
                      {
                        "name": "Cuidados de salud",
                        "children": [
                          {
                            "name": "Cuidados temporales",
                            "children": [
                              {
                                "name": "Mujeres",
                                "value": 37234
                              },
                              {
                                "name": "Hombres",
                                "value": 16381
                              }
                            ]
                          },
                          {
                            "name": "Cuidados especializados",
                            "children": [
                              {
                                "name": "Mujeres",
                                "value": 60189
                              },
                              {
                                "name": "Hombres",
                                "value": 40584
                              }
                            ]
                          }
                        ]
                      }
                    ]
                  },
                  {
                    "name": "ayuda a otros hogares y trabajo voluntario",
                    "children": [
                      {
                        "name": "Ayuda a otros hogares",
                        "children": [
                          {
                            "name": "Servicios domésticos no remunerados",
                            "children": [
                              {
                                "name": "Mujeres",
                                "value": 12852
                              },
                              {
                                "name": "Hombres",
                                "value": 7345
                              }
                            ]
                          },
                          {
                            "name": "Cuidado y apoyo a personas",
                            "children": [
                              {
                                "name": "Mujeres",
                                "value": 3450
                              },
                              {
                                "name": "Hombres",
                                "value": 1424
                              }
                            ]
                          }
                        ]
                      }
                    ]
                  }
                ]
              },    
              {
                "name": "2016",
                "children": [
                  {
                    "name": "alimentos",
                    "children": [
                      {
                        "name": "Mujeres",
                        "value": 859829
                      },
                      {
                        "name": "Hombres",
                        "value": 115505
                      }
                    ]
                  },
                  {
                    "name": "limpieza y mantenimiento",
                    "children": [
                      {
                        "name": "Limpieza",
                        "children": [
                          {
                            "name": "Mujeres",
                            "value": 588609
                          },
                          {
                            "name": "Hombres",
                            "value": 168313
                          }
                        ]
                      },
                      {
                        "name": "Mantenimiento",
                        "children": [
                          {
                            "name": "Mujeres",
                            "value": 13338
                          },
                          {
                            "name": "Hombres",
                            "value": 50144
                          }
                        ]
                      }
                    ]
                  },
                  {
                    "name": "limpieza y cuidado de la ropa y calzado",
                    "children": [
                      {
                        "name": "Mujeres",
                        "value": 294038
                      },
                      {
                        "name": "Hombres",
                        "value": 68283
                      }
                    ]
                  },
                  {
                    "name": "compras y administración del hogar",
                    "children": [
                      {
                        "name": "compras de bienes y servicios",
                        "children": [
                          {
                            "name": "Mujeres",
                            "value": 121492
                          },
                          {
                            "name": "Hombres",
                            "value": 86532
                          }
                        ]
                      },
                      {
                        "name": "administración del hogar",
                        "children": [
                          {
                            "name": "Mujeres",
                            "value": 125361
                          },
                          {
                            "name": "Hombres",
                            "value": 105358
                          }
                        ]
                      }
                    ]
                  },
                  {
                    "name": "cuidados y apoyo",
                    "children": [
                      {
                        "name": "cuidado general, ayuda y apoyo escolar",
                        "children": [
                          {
                            "name": "Mujeres",
                            "value": 520105
                          },
                          {
                            "name": "Hombres",
                            "value": 160734
                          }
                        ]
                      },
                      {
                        "name": "Cuidados de salud",
                        "children": [
                          {
                            "name": "Cuidados temporales",
                            "children": [
                              {
                                "name": "Mujeres",
                                "value": 38412
                              },
                              {
                                "name": "Hombres",
                                "value": 17050
                              }
                            ]
                          },
                          {
                            "name": "Cuidados especializados",
                            "children": [
                              {
                                "name": "Mujeres",
                                "value": 61273
                              },
                              {
                                "name": "Hombres",
                                "value": 40843
                              }
                            ]
                          }
                        ]
                      }
                    ]
                  },
                  {
                    "name": "ayuda a otros hogares y trabajo voluntario",
                    "children": [
                      {
                        "name": "Ayuda a otros hogares",
                        "children": [
                          {
                            "name": "Servicios domésticos no remunerados",
                            "children": [
                              {
                                "name": "Mujeres",
                                "value": 13406
                              },
                              {
                                "name": "Hombres",
                                "value": 7205
                              }
                            ]
                          },
                          {
                            "name": "Cuidado y apoyo a personas",
                            "children": [
                              {
                                "name": "Mujeres",
                                "value": 3989
                              },
                              {
                                "name": "Hombres",
                                "value": 2487
                              }
                            ]
                          }
                        ]
                      }
                    ]
                  }
                ]
              },    
              {
                "name": "2017",
                "children": [
                  {
                    "name": "alimentos",
                    "children": [
                      {
                        "name": "Mujeres",
                        "value": 875749
                      },
                      {
                        "name": "Hombres",
                        "value": 128399
                      }
                    ]
                  },
                  {
                    "name": "limpieza y mantenimiento",
                    "children": [
                      {
                        "name": "Limpieza",
                        "children": [
                          {
                            "name": "Mujeres",
                            "value": 595787
                          },
                          {
                            "name": "Hombres",
                            "value": 189198
                          }
                        ]
                      },
                      {
                        "name": "Mantenimiento",
                        "children": [
                          {
                            "name": "Mujeres",
                            "value": 13991
                          },
                          {
                            "name": "Hombres",
                            "value": 38129
                          }
                        ]
                      }
                    ]
                  },
                  {
                    "name": "limpieza y cuidado de la ropa y calzado",
                    "children": [
                      {
                        "name": "Mujeres",
                        "value": 299260
                      },
                      {
                        "name": "Hombres",
                        "value": 68445
                      }
                    ]
                  },
                  {
                    "name": "compras y administración del hogar",
                    "children": [
                      {
                        "name": "compras de bienes y servicios",
                        "children": [
                          {
                            "name": "Mujeres",
                            "value": 122971
                          },
                          {
                            "name": "Hombres",
                            "value": 89094
                          }
                        ]
                      },
                      {
                        "name": "administración del hogar",
                        "children": [
                          {
                            "name": "Mujeres",
                            "value": 129370
                          },
                          {
                            "name": "Hombres",
                            "value": 103108
                          }
                        ]
                      }
                    ]
                  },
                  {
                    "name": "cuidados y apoyo",
                    "children": [
                      {
                        "name": "cuidado general, ayuda y apoyo escolar",
                        "children": [
                          {
                            "name": "Mujeres",
                            "value": 528758
                          },
                          {
                            "name": "Hombres",
                            "value": 171988
                          }
                        ]
                      },
                      {
                        "name": "Cuidados de salud",
                        "children": [
                          {
                            "name": "Cuidados temporales",
                            "children": [
                              {
                                "name": "Mujeres",
                                "value": 39591
                              },
                              {
                                "name": "Hombres",
                                "value": 17877
                              }
                            ]
                          },
                          {
                            "name": "Cuidados especializados",
                            "children": [
                              {
                                "name": "Mujeres",
                                "value": 62515
                              },
                              {
                                "name": "Hombres",
                                "value": 44814
                              }
                            ]
                          }
                        ]
                      }
                    ]
                  },
                  {
                    "name": "ayuda a otros hogares y trabajo voluntario",
                    "children": [
                      {
                        "name": "Ayuda a otros hogares",
                        "children": [
                          {
                            "name": "Servicios domésticos no remunerados",
                            "children": [
                              {
                                "name": "Mujeres",
                                "value": 12305
                              },
                              {
                                "name": "Hombres",
                                "value": 6110
                              }
                            ]
                          },
                          {
                            "name": "Cuidado y apoyo a personas",
                            "children": [
                              {
                                "name": "Mujeres",
                                "value": 3335
                              },
                              {
                                "name": "Hombres",
                                "value": 1792
                              }
                            ]
                          }
                        ]
                      }
                    ]
                  }
                ]
              },    
              {
                "name": "2018",
                "children": [
                  {
                    "name": "alimentos",
                    "children": [
                      {
                        "name": "Mujeres",
                        "value": 900121
                      },
                      {
                        "name": "Hombres",
                        "value": 124779
                      }
                    ]
                  },
                  {
                    "name": "limpieza y mantenimiento",
                    "children": [
                      {
                        "name": "Limpieza",
                        "children": [
                          {
                            "name": "Mujeres",
                            "value": 612237
                          },
                          {
                            "name": "Hombres",
                            "value": 202186
                          }
                        ]
                      },
                      {
                        "name": "Mantenimiento",
                        "children": [
                          {
                            "name": "Mujeres",
                            "value": 12720
                          },
                          {
                            "name": "Hombres",
                            "value": 36729
                          }
                        ]
                      }
                    ]
                  },
                  {
                    "name": "limpieza y cuidado de la ropa y calzado",
                    "children": [
                      {
                        "name": "Mujeres",
                        "value": 304029
                      },
                      {
                        "name": "Hombres",
                        "value": 71385
                      }
                    ]
                  },
                  {
                    "name": "compras y administración del hogar",
                    "children": [
                      {
                        "name": "compras de bienes y servicios",
                        "children": [
                          {
                            "name": "Mujeres",
                            "value": 125556
                          },
                          {
                            "name": "Hombres",
                            "value": 88623
                          }
                        ]
                      },
                      {
                        "name": "administración del hogar",
                        "children": [
                          {
                            "name": "Mujeres",
                            "value": 131025
                          },
                          {
                            "name": "Hombres",
                            "value": 105828
                          }
                        ]
                      }
                    ]
                  },
                  {
                    "name": "cuidados y apoyo",
                    "children": [
                      {
                        "name": "cuidado general, ayuda y apoyo escolar",
                        "children": [
                          {
                            "name": "Mujeres",
                            "value": 542058
                          },
                          {
                            "name": "Hombres",
                            "value": 177321
                          }
                        ]
                      },
                      {
                        "name": "Cuidados de salud",
                        "children": [
                          {
                            "name": "Cuidados temporales",
                            "children": [
                              {
                                "name": "Mujeres",
                                "value": 39793
                              },
                              {
                                "name": "Hombres",
                                "value": 17960
                              }
                            ]
                          },
                          {
                            "name": "Cuidados especializados",
                            "children": [
                              {
                                "name": "Mujeres",
                                "value": 65189
                              },
                              {
                                "name": "Hombres",
                                "value": 46190
                              }
                            ]
                          }
                        ]
                      }
                    ]
                  },
                  {
                    "name": "ayuda a otros hogares y trabajo voluntario",
                    "children": [
                      {
                        "name": "Ayuda a otros hogares",
                        "children": [
                          {
                            "name": "Servicios domésticos no remunerados",
                            "children": [
                              {
                                "name": "Mujeres",
                                "value": 13674
                              },
                              {
                                "name": "Hombres",
                                "value": 6915
                              }
                            ]
                          },
                          {
                            "name": "Cuidado y apoyo a personas",
                            "children": [
                              {
                                "name": "Mujeres",
                                "value": 4231
                              },
                              {
                                "name": "Hombres",
                                "value": 2530
                              }
                            ]
                          }
                        ]
                      }
                    ]
                  }
                ]
              },    
              {
                "name": "2019",
                "children": [
                  {
                    "name": "alimentos",
                    "children": [
                      {
                        "name": "Mujeres",
                        "value": 928402
                      },
                      {
                        "name": "Hombres",
                        "value": 138420
                      }
                    ]
                  },
                  {
                    "name": "limpieza y mantenimiento",
                    "children": [
                      {
                        "name": "Limpieza",
                        "children": [
                          {
                            "name": "Mujeres",
                            "value": 628733
                          },
                          {
                            "name": "Hombres",
                            "value": 214864
                          }
                        ]
                      },
                      {
                        "name": "Mantenimiento",
                        "children": [
                          {
                            "name": "Mujeres",
                            "value": 13939
                          },
                          {
                            "name": "Hombres",
                            "value": 41255
                          }
                        ]
                      }
                    ]
                  },
                  {
                    "name": "limpieza y cuidado de la ropa y calzado",
                    "children": [
                      {
                        "name": "Mujeres",
                        "value": 307749
                      },
                      {
                        "name": "Hombres",
                        "value": 72800
                      }
                    ]
                  },
                  {
                    "name": "compras y administración del hogar",
                    "children": [
                      {
                        "name": "compras de bienes y servicios",
                        "children": [
                          {
                            "name": "Mujeres",
                            "value": 128227
                          },
                          {
                            "name": "Hombres",
                            "value": 92600
                          }
                        ]
                      },
                      {
                        "name": "administración del hogar",
                        "children": [
                          {
                            "name": "Mujeres",
                            "value": 132516
                          },
                          {
                            "name": "Hombres",
                            "value": 88510
                          }
                        ]
                      }
                    ]
                  },
                  {
                    "name": "cuidados y apoyo",
                    "children": [
                      {
                        "name": "cuidado general, ayuda y apoyo escolar",
                        "children": [
                          {
                            "name": "Mujeres",
                            "value": 558487
                          },
                          {
                            "name": "Hombres",
                            "value": 183304
                          }
                        ]
                      },
                      {
                        "name": "Cuidados de salud",
                        "children": [
                          {
                            "name": "Cuidados temporales",
                            "children": [
                              {
                                "name": "Mujeres",
                                "value": 42956
                              },
                              {
                                "name": "Hombres",
                                "value": 19306
                              }
                            ]
                          },
                          {
                            "name": "Cuidados especializados",
                            "children": [
                              {
                                "name": "Mujeres",
                                "value": 65528
                              },
                              {
                                "name": "Hombres",
                                "value": 46529
                              }
                            ]
                          }
                        ]
                      }
                    ]
                  },
                  {
                    "name": "ayuda a otros hogares y trabajo voluntario",
                    "children": [
                      {
                        "name": "Ayuda a otros hogares",
                        "children": [
                          {
                            "name": "Servicios domésticos no remunerados",
                            "children": [
                              {
                                "name": "Mujeres",
                                "value": 13417
                              },
                              {
                                "name": "Hombres",
                                "value": 7116
                              }
                            ]
                          },
                          {
                            "name": "Cuidado y apoyo a personas",
                            "children": [
                              {
                                "name": "Mujeres",
                                "value": 4872
                              },
                              {
                                "name": "Hombres",
                                "value": 2934
                              }
                            ]
                          }
                        ]
                      }
                    ]
                  }
                ]
              },    
              {
                "name": "2020",
                "children": [
                  {
                    "name": "alimentos",
                    "children": [
                      {
                        "name": "Mujeres",
                        "value": 1158761
                      },
                      {
                        "name": "Hombres",
                        "value": 250843
                      }
                    ]
                  },
                  {
                    "name": "limpieza y mantenimiento",
                    "children": [
                      {
                        "name": "Limpieza",
                        "children": [
                          {
                            "name": "Mujeres",
                            "value": 978561
                          },
                          {
                            "name": "Hombres",
                            "value": 357732
                          }
                        ]
                      },
                      {
                        "name": "Mantenimiento",
                        "children": [
                          {
                            "name": "Mujeres",
                            "value": 11988
                          },
                          {
                            "name": "Hombres",
                            "value": 81715
                          }
                        ]
                      }
                    ]
                  },
                  {
                    "name": "limpieza y cuidado de la ropa y calzado",
                    "children": [
                      {
                        "name": "Mujeres",
                        "value": 404606
                      },
                      {
                        "name": "Hombres",
                        "value": 105650
                      }
                    ]
                  },
                  {
                    "name": "compras y administración del hogar",
                    "children": [
                      {
                        "name": "compras de bienes y servicios",
                        "children": [
                          {
                            "name": "Mujeres",
                            "value": 174940
                          },
                          {
                            "name": "Hombres",
                            "value": 114262
                          }
                        ]
                      },
                      {
                        "name": "administración del hogar",
                        "children": [
                          {
                            "name": "Mujeres",
                            "value": 182749
                          },
                          {
                            "name": "Hombres",
                            "value": 141742
                          }
                        ]
                      }
                    ]
                  },
                  {
                    "name": "cuidados y apoyo",
                    "children": [
                      {
                        "name": "cuidado general, ayuda y apoyo escolar",
                        "children": [
                          {
                            "name": "Mujeres",
                            "value": 1163287
                          },
                          {
                            "name": "Hombres",
                            "value": 373270
                          }
                        ]
                      },
                      {
                        "name": "Cuidados de salud",
                        "children": [
                          {
                            "name": "Cuidados temporales",
                            "children": [
                              {
                                "name": "Mujeres",
                                "value": 29321
                              },
                              {
                                "name": "Hombres",
                                "value": 7870
                              }
                            ]
                          },
                          {
                            "name": "Cuidados especializados",
                            "children": [
                              {
                                "name": "Mujeres",
                                "value": 87219
                              },
                              {
                                "name": "Hombres",
                                "value": 36996
                              }
                            ]
                          }
                        ]
                      }
                    ]
                  },
                  {
                    "name": "ayuda a otros hogares y trabajo voluntario",
                    "children": [
                      {
                        "name": "Ayuda a otros hogares",
                        "children": [
                          {
                            "name": "Servicios domésticos no remunerados",
                            "children": [
                              {
                                "name": "Mujeres",
                                "value": 50568
                              },
                              {
                                "name": "Hombres",
                                "value": 18429
                              }
                            ]
                          },
                          {
                            "name": "Cuidado y apoyo a personas",
                            "children": [
                              {
                                "name": "Mujeres",
                                "value": 312109
                              },
                              {
                                "name": "Hombres",
                                "value": 123672
                              }
                            ]
                          }
                        ]
                      }
                    ]
                  }
                ]
              },    
              {
                "name": "2021",
                "children": [
                  {
                    "name": "alimentos",
                    "children": [
                      {
                        "name": "Mujeres",
                        "value": 1204422
                      },
                      {
                        "name": "Hombres",
                        "value": 270996
                      }
                    ]
                  },
                  {
                    "name": "limpieza y mantenimiento",
                    "children": [
                      {
                        "name": "Limpieza",
                        "children": [
                          {
                            "name": "Mujeres",
                            "value": 1040605
                          },
                          {
                            "name": "Hombres",
                            "value": 390279
                          }
                        ]
                      },
                      {
                        "name": "Mantenimiento",
                        "children": [
                          {
                            "name": "Mujeres",
                            "value": 12123
                          },
                          {
                            "name": "Hombres",
                            "value": 82710
                          }
                        ]
                      }
                    ]
                  },
                  {
                    "name": "limpieza y cuidado de la ropa y calzado",
                    "children": [
                      {
                        "name": "Mujeres",
                        "value": 418518
                      },
                      {
                        "name": "Hombres",
                        "value": 112367
                      }
                    ]
                  },
                  {
                    "name": "compras y administración del hogar",
                    "children": [
                      {
                        "name": "compras de bienes y servicios",
                        "children": [
                          {
                            "name": "Mujeres",
                            "value": 187445
                          },
                          {
                            "name": "Hombres",
                            "value": 123881
                          }
                        ]
                      },
                      {
                        "name": "administración del hogar",
                        "children": [
                          {
                            "name": "Mujeres",
                            "value": 233999
                          },
                          {
                            "name": "Hombres",
                            "value": 180944
                          }
                        ]
                      }
                    ]
                  },
                  {
                    "name": "cuidados y apoyo",
                    "children": [
                      {
                        "name": "cuidado general, ayuda y apoyo escolar",
                        "children": [
                          {
                            "name": "Mujeres",
                            "value": 1188313
                          },
                          {
                            "name": "Hombres",
                            "value": 388685
                          }
                        ]
                      },
                      {
                        "name": "Cuidados de salud",
                        "children": [
                          {
                            "name": "Cuidados temporales",
                            "children": [
                              {
                                "name": "Mujeres",
                                "value": 28422
                              },
                              {
                                "name": "Hombres",
                                "value": 7072
                              }
                            ]
                          },
                          {
                            "name": "Cuidados especializados",
                            "children": [
                              {
                                "name": "Mujeres",
                                "value": 78026
                              },
                              {
                                "name": "Hombres",
                                "value": 33581
                              }
                            ]
                          }
                        ]
                      }
                    ]
                  },
                  {
                    "name": "ayuda a otros hogares y trabajo voluntario",
                    "children": [
                      {
                        "name": "Ayuda a otros hogares",
                        "children": [
                          {
                            "name": "Servicios domésticos no remunerados",
                            "children": [
                              {
                                "name": "Mujeres",
                                "value": 53184
                              },
                              {
                                "name": "Hombres",
                                "value": 19684
                              }
                            ]
                          },
                          {
                            "name": "Cuidado y apoyo a personas",
                            "children": [
                              {
                                "name": "Mujeres",
                                "value": 298144
                              },
                              {
                                "name": "Hombres",
                                "value": 121566
                              }
                            ]
                          }
                        ]
                      }
                    ]
                  }
                ]
              },    
              {
                "name": "2022",
                "children": [
                  {
                    "name": "alimentos",
                    "children": [
                      {
                        "name": "Mujeres",
                        "value": 1312757
                      },
                      {
                        "name": "Hombres",
                        "value": 306225
                      }
                    ]
                  },
                  {
                    "name": "limpieza y mantenimiento",
                    "children": [
                      {
                        "name": "Limpieza",
                        "children": [
                          {
                            "name": "Mujeres",
                            "value": 1156714
                          },
                          {
                            "name": "Hombres",
                            "value": 443786
                          }
                        ]
                      },
                      {
                        "name": "Mantenimiento",
                        "children": [
                          {
                            "name": "Mujeres",
                            "value": 12333
                          },
                          {
                            "name": "Hombres",
                            "value": 84714
                          }
                        ]
                      }
                    ]
                  },
                  {
                    "name": "limpieza y cuidado de la ropa y calzado",
                    "children": [
                      {
                        "name": "Mujeres",
                        "value": 456532
                      },
                      {
                        "name": "Hombres",
                        "value": 128184
                      }
                    ]
                  },
                  {
                    "name": "compras y administración del hogar",
                    "children": [
                      {
                        "name": "compras de bienes y servicios",
                        "children": [
                          {
                            "name": "Mujeres",
                            "value": 217465
                          },
                          {
                            "name": "Hombres",
                            "value": 145282
                          }
                        ]
                      },
                      {
                        "name": "administración del hogar",
                        "children": [
                          {
                            "name": "Mujeres",
                            "value": 263413
                          },
                          {
                            "name": "Hombres",
                            "value": 206195
                          }
                        ]
                      }
                    ]
                  },
                  {
                    "name": "cuidados y apoyo",
                    "children": [
                      {
                        "name": "cuidado general, ayuda y apoyo escolar",
                        "children": [
                          {
                            "name": "Mujeres",
                            "value": 1230535
                          },
                          {
                            "name": "Hombres",
                            "value": 410237
                          }
                        ]
                      },
                      {
                        "name": "Cuidados de salud",
                        "children": [
                          {
                            "name": "Cuidados temporales",
                            "children": [
                              {
                                "name": "Mujeres",
                                "value": 29196
                              },
                              {
                                "name": "Hombres",
                                "value": 6702
                              }
                            ]
                          },
                          {
                            "name": "Cuidados especializados",
                            "children": [
                              {
                                "name": "Mujeres",
                                "value": 75693
                              },
                              {
                                "name": "Hombres",
                                "value": 33045
                              }
                            ]
                          }
                        ]
                      }
                    ]
                  },
                  {
                    "name": "ayuda a otros hogares y trabajo voluntario",
                    "children": [
                      {
                        "name": "Ayuda a otros hogares",
                        "children": [
                          {
                            "name": "Servicios domésticos no remunerados",
                            "children": [
                              {
                                "name": "Mujeres",
                                "value": 57716
                              },
                              {
                                "name": "Hombres",
                                "value": 21686
                              }
                            ]
                          },
                          {
                            "name": "Cuidado y apoyo a personas",
                            "children": [
                              {
                                "name": "Mujeres",
                                "value": 293110
                              },
                              {
                                "name": "Hombres",
                                "value": 122968
                              }
                            ]
                          }
                        ]
                      }
                    ]
                  }
                ]
              }

            
        ]
    };

    function chart(data) {
        const width = 1200;
        const height = width;
        const radius = width / 6;

        const color = d3.scaleOrdinal(d3.quantize(d3.interpolateRainbow, data.children.length + 1));

        const hierarchy = d3.hierarchy(data)
            .sum(d => d.value)
            .sort((a, b) => b.value - a.value);

        const root = d3.partition()
            .size([2 * Math.PI, hierarchy.height + 1])
            (hierarchy);

        root.each(d => d.current = d);

        const arc = d3.arc()
            .startAngle(d => d.x0)
            .endAngle(d => d.x1)
            .padAngle(d => Math.min((d.x1 - d.x0) / 2, 0.005))
            .padRadius(radius * 1.5)
            .innerRadius(d => d.y0 * radius)
            .outerRadius(d => Math.max(d.y0 * radius, d.y1 * radius - 1));

        const svg = d3.create("svg")
            .attr("viewBox", [-width / 2, -height / 2, width, width])
            .style("font", "12px sans-serif");

        const path = svg.append("g")
            .selectAll("path")
            .data(root.descendants().slice(1))
            .join("path")
            .attr("fill", d => { while (d.depth > 1) d = d.parent; return color(d.data.name); })
            .attr("fill-opacity", d => arcVisible(d.current) ? (d.children ? 0.6 : 0.4) : 0)
            .attr("pointer-events", d => arcVisible(d.current) ? "auto" : "none")
            .attr("d", d => arc(d.current));

        path.filter(d => d.children)
            .style("cursor", "pointer")
            .on("click", clicked);

        const format = d3.format(",d");
        const formatPercent = d3.format(".2%");

        path.append("title")
            .text(d => {
                const percentage = d.value / (d.parent ? d.parent.value : root.value);
                return `${d.data.name}\n${format(d.value)} (${formatPercent(percentage)})`;
            });

        const label = svg.append("g")
            .attr("pointer-events", "none")
            .attr("text-anchor", "middle")
            .style("user-select", "none")
            .selectAll("text")
            .data(root.descendants().slice(1))
            .join("text")
            .attr("dy", "0.35em")
            .attr("fill-opacity", d => +labelVisible(d.current))
            .attr("transform", d => labelTransform(d.current))
            .text(d => d.data.name);

        const parent = svg.append("circle")
            .datum(root)
            .attr("r", radius)
            .attr("fill", "none")
            .attr("pointer-events", "all")
            .on("click", clicked);

        function clicked(event, p) {
            parent.datum(p.parent || root);

            root.each(d => d.target = {
                x0: Math.max(0, Math.min(1, (d.x0 - p.x0) / (p.x1 - p.x0))) * 2 * Math.PI,
                x1: Math.max(0, Math.min(1, (d.x1 - p.x0) / (p.x1 - p.x0))) * 2 * Math.PI,
                y0: Math.max(0, d.y0 - p.depth),
                y1: Math.max(0, d.y1 - p.depth)
            });

            const t = svg.transition().duration(750);

            path.transition(t)
                .tween("data", d => {
                    const i = d3.interpolate(d.current, d.target);
                    return t => d.current = i(t);
                })
                .filter(function (d) {
                    return +this.getAttribute("fill-opacity") || arcVisible(d.target);
                })
                .attr("fill-opacity", d => arcVisible(d.target) ? (d.children ? 0.6 : 0.4) : 0)
                .attr("pointer-events", d => arcVisible(d.target) ? "auto" : "none")
                .attrTween("d", d => () => arc(d.current));

            label.filter(function (d) {
                return +this.getAttribute("fill-opacity") || labelVisible(d.target);
            }).transition(t)
                .attr("fill-opacity", d => +labelVisible(d.target))
                .attrTween("transform", d => () => labelTransform(d.current));
        }

        function arcVisible(d) {
            return d.y1 <= 3 && d.y0 >= 1 && d.x1 > d.x0;
        }

        function labelVisible(d) {
            return d.y1 <= 3 && d.y0 >= 1 && (d.y1 - d.y0) * (d.x1 - d.x0) > 0.03;
        }

        function labelTransform(d) {
            const x = (d.x0 + d.x1) / 2 * 180 / Math.PI;
            const y = (d.y0 + d.y1) / 2 * radius;
            return `rotate(${x - 90}) translate(${y},0) rotate(${x < 180 ? 0 : 180})`;
        }

        return svg.node();
    }

    document.getElementById('chart-container').appendChild(chart(dataAnual));
});
