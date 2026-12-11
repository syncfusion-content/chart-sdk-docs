{% raw %}
import * as React from "react";
import * as ReactDOM from "react-dom";
import { useMemo, useState } from "react";
import { StockChartComponent, Inject, DateTime, Tooltip, Crosshair, LineSeries, DataGrouping } from '@syncfusion/ej2-react-charts';
import { generateData, StockData } from './datasource';

type Settings = {
    pointCount: number;
    enabled: boolean;
    forced: boolean;
    groupAll: boolean;
    groupPixelWidth: number;
    approximation: string;
    unit: keyof typeof units;
    anchor: string;
    firstAnchor: string;
    lastAnchor: string;
};

const units = {
    fiveMinutes: [{ intervalType: 'Minutes', intervals: [5] }],
    fifteenMinutes: [{ intervalType: 'Minutes', intervals: [15] }],
    thirtyMinutes: [{ intervalType: 'Minutes', intervals: [30] }],
    oneHour: [{ intervalType: 'Hours', intervals: [1] }]
};

const initialState: Settings = {
    pointCount: 720,
    enabled: true,
    forced: true,
    groupAll: false,
    groupPixelWidth: 80,
    approximation: 'Average',
    unit: 'thirtyMinutes',
    anchor: 'Start',
    firstAnchor: '',
    lastAnchor: ''
};

function App() {
    const [settings, setSettings] = useState<Settings>(initialState);

    const update = <K extends keyof Settings>(key: K, value: Settings[K]) => setSettings((prev) => ({ ...prev, [key]: value }));

    const data: StockData[] = useMemo(() => generateData(settings.pointCount), [settings.pointCount]);

    const series: any[] = [
        {
            dataSource: data,
            xName: 'x',
            yName: 'close',
            type: 'Line',
            name: 'Price',
            width: 2,
            marker: { visible: true, width: 8, height: 8 },
            dataGrouping: {
                enabled: settings.enabled,
                forced: settings.forced,
                groupAll: settings.groupAll,
                groupPixelWidth: settings.groupPixelWidth,
                approximation: settings.approximation,
                units: units[settings.unit],
                anchor: settings.anchor,
                firstAnchor: settings.firstAnchor || null,
                lastAnchor: settings.lastAnchor || null
            }
        }
    ];

    return (
        <div>
            <div id="controls" style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '12px', padding: '12px', borderBottom: '1px solid #d5d5d5' }}>
                <label>
                    Data Count:{' '}
                    <select value={settings.pointCount} onChange={(e) => update('pointCount', Number(e.target.value))}>
                        <option value={12}>12 Points</option>
                        <option value={720}>720 Points</option>
                    </select>
                </label>
                <label><input type="checkbox" checked={settings.enabled} onChange={(e) => update('enabled', e.target.checked)} /> Enabled</label>
                <label><input type="checkbox" checked={settings.forced} onChange={(e) => update('forced', e.target.checked)} /> Forced</label>
                <label><input type="checkbox" checked={settings.groupAll} onChange={(e) => update('groupAll', e.target.checked)} /> Group All</label>
                <label>
                    Group Pixel Width:{' '}
                    <select value={settings.groupPixelWidth} onChange={(e) => update('groupPixelWidth', Number(e.target.value))}>
                        <option value={5}>5 px</option>
                        <option value={20}>20 px</option>
                        <option value={50}>50 px</option>
                        <option value={80}>80 px</option>
                        <option value={120}>120 px</option>
                    </select>
                </label>
                <label>
                    Approximation:{' '}
                    <select value={settings.approximation} onChange={(e) => update('approximation', e.target.value)}>
                        <option value="Average">Average</option>
                        <option value="Open">Open</option>
                        <option value="High">High</option>
                        <option value="Low">Low</option>
                        <option value="Close">Close</option>
                        <option value="Sum">Sum</option>
                    </select>
                </label>
                <label>
                    Units:{' '}
                    <select value={settings.unit} onChange={(e) => update('unit', e.target.value as keyof typeof units)}>
                        <option value="fiveMinutes">5 Minutes</option>
                        <option value="fifteenMinutes">15 Minutes</option>
                        <option value="thirtyMinutes">30 Minutes</option>
                        <option value="oneHour">1 Hour</option>
                    </select>
                </label>
                <label>
                    Anchor:{' '}
                    <select value={settings.anchor} onChange={(e) => update('anchor', e.target.value)}>
                        <option value="Start">Start</option>
                        <option value="Middle">Middle</option>
                        <option value="End">End</option>
                    </select>
                </label>
                <label>
                    First Anchor:{' '}
                    <select value={settings.firstAnchor} onChange={(e) => update('firstAnchor', e.target.value)}>
                        <option value="">Inherit</option>
                        <option value="Start">Start</option>
                        <option value="Middle">Middle</option>
                        <option value="End">End</option>
                        <option value="FirstPoint">First Point</option>
                    </select>
                </label>
                <label>
                    Last Anchor:{' '}
                    <select value={settings.lastAnchor} onChange={(e) => update('lastAnchor', e.target.value)}>
                        <option value="">Inherit</option>
                        <option value="Start">Start</option>
                        <option value="Middle">Middle</option>
                        <option value="End">End</option>
                        <option value="LastPoint">Last Point</option>
                    </select>
                </label>
            </div>
            <StockChartComponent id='stockchart'
                series={series}
                primaryXAxis={{
                    valueType: 'DateTime',
                    majorGridLines: { width: 0 }
                }}
                primaryYAxis={{
                    lineStyle: { width: 0 },
                    majorTickLines: { width: 0 }
                }}
                title={'Data Grouping - ' + settings.pointCount + ' Raw Points'}
                tooltip={{ enable: true, shared: false, format: '${point.x} : <b>${point.y}</b>' }}
                crosshair={{ enable: true, lineType: 'Both' }}
                enableSelector={false}
                enablePeriodSelector={false}
                chartArea={{ border: { width: 0 } }}
                height='400px'>
                <Inject services={[DateTime, Tooltip, Crosshair, LineSeries, DataGrouping]} />
            </StockChartComponent>
        </div>
    );
}
export default App;
ReactDOM.render(<App />, document.getElementById("charts"));
{% endraw %}
