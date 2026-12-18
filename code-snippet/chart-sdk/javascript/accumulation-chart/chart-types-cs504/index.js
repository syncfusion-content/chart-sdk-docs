var piechart = new ej.charts.AccumulationChart({
    title: 'IT Department Budget Allocation',
    enableSmartLabels: true,
    legendSettings: { visible: false },
    series: [
        {
            dataSource: [
                { x: 'Telecommunications', y: 26 },
                { x: 'Infrastructure Modernization', y: 22 },
                { x: 'Cybersecurity Operations', y: 18 },
                { x: 'Administration', y: 14 },
                { x: 'Internationalization Projects', y: 12 },
                { x: 'Research', y: 8 }
            ],
            xName: 'x',
            yName: 'y',
            radius: '65%',
            dataLabel: {
                visible: true,
                name: 'x',
                position: 'Outside',
                maxWidth: 70,
                // Break the label at any character, so long single words also fit within maxWidth.
                textWrap: 'AnyWhere'
            }
        }
    ]
}, '#element');
