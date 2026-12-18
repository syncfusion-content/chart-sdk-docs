{% raw %}
import * as React from 'react';
import * as ReactDOM from 'react-dom';
import { ChartComponent, SeriesCollectionDirective, SeriesDirective, Inject, LineSeries, Boost } from '@syncfusion/ej2-react-charts';

const seriesData: { x: number; y: number }[][] = [];
for (let s = 0; s < 4; s++) {
    const data: { x: number; y: number }[] = [];
    for (let i = 0; i < 100; i++) {
        data.push({ x: i, y: Math.random() * 100 });
    }
    seriesData.push(data);
}

const startTime: number = performance.now();

function App() {
    const loadedHandler = (): void => {
        const renderTime: string = (performance.now() - startTime).toFixed(2);
        const timeElement: HTMLElement | null = document.getElementById('render-time');
        if (timeElement) {
            timeElement.textContent = 'Rendering time of 400 points using WebGL is: ' + renderTime + ' ms';
        }
    };

    return (
        <div>
            <ChartComponent
                id="charts"
                boostSettings={{
                    enable: true,
                    seriesThreshold: 3
                }}
                primaryXAxis={{ valueType: 'Double' }}
                primaryYAxis={{ valueType: 'Double' }}
                loaded={loadedHandler}
            >
                <Inject services={[LineSeries, Boost]} />
                <SeriesCollectionDirective>
                    {seriesData.map((data, index) => (
                        <SeriesDirective key={index} dataSource={data} xName="x" yName="y" type="Line" />
                    ))}
                </SeriesCollectionDirective>
            </ChartComponent>
            <div id="render-time"></div>
        </div>
    );
}

export default App;
ReactDOM.render(<App />, document.getElementById('charts'));
{% endraw %}