var piechart = new ej.charts.AccumulationChart({
    title: 'Monthly Household Expenses',
    enableSmartLabels: true,
    legendSettings: { visible: false },
    series: [
        {
            dataSource: [
                { x: 'Housing, Rent and Home Maintenance', y: 32 },
                { x: 'Food, Groceries and Dining Out', y: 18 },
                { x: 'Transportation and Fuel', y: 14 },
                { x: 'Healthcare and Insurance Premiums', y: 11 },
                { x: 'Education', y: 9 },
                { x: 'Entertainment and Streaming Services', y: 8 },
                { x: 'Savings', y: 8 }
            ],
            xName: 'x',
            yName: 'y',
            radius: '65%',
            dataLabel: {
                visible: true,
                name: 'x',
                position: 'Outside',
                // Each label line is at most 100 pixels wide.
                maxWidth: 100,
                // Long labels break into several lines instead of being trimmed.
                textWrap: 'Wrap'
            }
        }
    ]
}, '#element');
