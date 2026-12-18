var piechart = new ej.charts.AccumulationChart({
    title: 'Website Traffic by Marketing Channel',
    enableSmartLabels: true,
    legendSettings: { visible: false },
    series: [
        {
            dataSource: [
                { x: 'Search Engine Ads', y: 30 },
                { x: 'Social Media', y: 24 },
                { x: 'Email Campaigns', y: 16 },
                { x: 'Affiliate Partners', y: 12 },
                { x: 'Events', y: 8 },
                { x: 'Print Media', y: 6 },
                { x: 'Podcasts', y: 4 }
            ],
            xName: 'x',
            yName: 'y',
            radius: '70%',
            dataLabel: {
                visible: true,
                name: 'x',
                // Connector lines are drawn only for labels placed outside the slices.
                position: 'Outside',
                connectorStyle: {
                    // Straight connector line. Use 'Curve' for a curved line.
                    type: 'Line',
                    color: '#5c5c5c',
                    width: 1.5,
                    // Distance between the slice edge and the label.
                    length: '30px',
                    dashArray: '4,2'
                }
            }
        }
    ]
}, '#element');
