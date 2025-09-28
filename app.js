 // Bar Chart - Impressions vs Clicks with realistic styling
        const barOptions = {
            series: [
                {
                    name: 'Impressions',
                    data: [200, 250, 190, 120, 350, 50, 180]
                },
                {
                    name: 'Clicks',
                    data: [450, 430, 320, 250, 520, 280, 510]
                }
            ],
            chart: {
                type: 'bar',
                height: 350,
                toolbar: {
                    show: false
                },
                dropShadow: {
                    enabled: true,
                    top: 1,
                    left: 1,
                    blur: 2,
                    opacity: 0.2,
                }
            },
            plotOptions: {
                bar: {
                    horizontal: false,
                    columnWidth: '60%',
                    borderRadius: 6,
                    dataLabels: {
                        position: 'top'
                    },
                }
            },
            colors: ['#9CD3B4', '#7C3AED'],
            dataLabels: {
                enabled: false
            },
            stroke: {
                show: true,
                width: 2,
                colors: ['transparent']
            },
            xaxis: {
                categories: ['Aug 01', 'Aug 7', 'Aug 14', 'Aug 21', 'Aug 27', 'Sep 03', 'Sep 10'],
                labels: {
                    style: {
                        colors: '#666',
                        fontSize: '12px'
                    }
                }
            },
            yaxis: {
                max: 600,
                tickAmount: 6,
                labels: {
                    style: {
                        colors: '#666',
                        fontSize: '12px'
                    },
                    formatter: function(val) {
                        return val.toFixed(0);
                    }
                }
            },
            fill: {
                opacity: 1,
                type: 'gradient',
                gradient: {
                    shade: 'light',
                    type: 'vertical',
                    shadeIntensity: 0.25,
                    gradientToColors: undefined,
                    inverseColors: true,
                    opacityFrom: 0.85,
                    opacityTo: 0.85,
                    stops: [50, 0, 100]
                }
            },
            grid: {
                borderColor: '#f0f0f0',
                strokeDashArray: 4,
                yaxis: {
                    lines: {
                        show: true
                    }
                },
                xaxis: {
                    lines: {
                        show: false
                    }
                }
            },
            tooltip: {
                y: {
                    formatter: function(val) {
                        return val;
                    }
                }
            },
            legend: {
                position: 'top',
                horizontalAlign: 'right',
                fontSize: '14px',
                fontWeight: 500,
                labels: {
                    colors: '#666'
                },
                markers: {
                    radius: 4
                }
            },
            responsive: [{
                breakpoint: 768,
                options: {
                    plotOptions: {
                        bar: {
                            columnWidth: '80%'
                        }
                    },
                    legend: {
                        position: 'bottom'
                    }
                }
            }]
        };

        // Half Circle Gauge Chart - Account Summary
        const gaugeOptions = {
            series: [75],
            chart: {
                type: 'radialBar',
                height: 250,
                offsetY: -20,
                sparkline: {
                    enabled: true
                }
            },
            plotOptions: {
                radialBar: {
                    startAngle: -90,
                    endAngle: 90,
                    track: {
                        background: "#e7e7e7",
                        strokeWidth: '97%',
                        margin: 5,
                        dropShadow: {
                            enabled: true,
                            top: 2,
                            left: 0,
                            blur: 4,
                            opacity: 0.15
                        }
                    },
                    dataLabels: {
                        name: {
                            show: false
                        },
                        value: {
                            offsetY: -2,
                            fontSize: '22px',
                            fontWeight: '600',
                            color: '#333',
                            formatter: function(val) {
                                return val + "%";
                            }
                        }
                    },
                    hollow: {
                        size: '65%',
                        background: 'transparent',
                    }
                }
            },
            fill: {
                type: 'gradient',
                gradient: {
                    shade: 'light',
                    shadeIntensity: 0.4,
                    inverseColors: false,
                    opacityFrom: 1,
                    opacityTo: 1,
                    stops: [0, 50, 53, 91],
                    colorStops: [
                        {
                            offset: 0,
                            color: '#56CCF2',
                            opacity: 1
                        },
                        {
                            offset: 50,
                            color: '#F2994A',
                            opacity: 1
                        },
                        {
                            offset: 100,
                            color: '#6FCF97',
                            opacity: 1
                        }
                    ]
                }
            },
            labels: ['Budget Usage'],
            responsive: [{
                breakpoint: 480,
                options: {
                    chart: {
                        height: 200
                    }
                }
            }]
        };

        // Render charts
        const barChart = new ApexCharts(document.querySelector("#barChart"), barOptions);
        barChart.render();

        const gaugeChart = new ApexCharts(document.querySelector("#gaugeChart"), gaugeOptions);
        gaugeChart.render();