var piechart = new ej.charts.AccumulationChart({
    title: 'Online Store Sales by Category',
    enableSmartLabels: true,
    legendSettings: { visible: false },
    series: [
        {
            dataSource: [
                { x: 'Consumer Electronics and Accessories', y: 30 },
                { x: 'Fashion, Apparel and Footwear', y: 25 },
                { x: 'Home, Kitchen and Furniture', y: 20 },
                { x: 'Health and Personal Care', y: 15 },
                { x: 'Books and Stationery', y: 10 }
            ],
            xName: 'x',
            yName: 'y',
            innerRadius: '40%',
            dataLabel: {
                visible: true,
                name: 'x',
                position: 'Inside',
                // maxWidth is not set, so each label is trimmed to the width of the doughnut ring.
                textWrap: 'Normal',
                textOverflow: 'Ellipsis'
            }
        }
    ]
}, '#element');
