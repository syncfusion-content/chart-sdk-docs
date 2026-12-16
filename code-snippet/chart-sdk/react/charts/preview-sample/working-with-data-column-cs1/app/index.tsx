{% raw %}
import * as React from 'react';
import * as ReactDOM from 'react-dom';
import { ChartComponent, SeriesCollectionDirective, SeriesDirective, Inject, LineSeries, Boost } from '@syncfusion/ej2-react-charts';

const count: number = 100000;
const x: Float64Array = new Float64Array(count);
const y: Float64Array = new Float64Array(count);

for (let i = 0; i < count; i++) {
    x[i] = i;
    y[i] = Math.random() * 100;
}

const startTime: number = performance.now();

function App() {
    const loadedHandler = (): void => {
        const renderTime: string = (performance.now() - startTime).toFixed(2);
        const timeElement: HTMLElement | null = document.getElementById('render-time');
        if (timeElement) {
            timeElement.textContent = 'Rendering time of 100000 points using WebGL is: ' + renderTime + ' ms';
        }
    };

    return (
        <div>
            <ChartComponent
                id="charts"
                boostSettings={{ enable: true }}
                primaryXAxis={{ valueType: 'Double' }}
                primaryYAxis={{ valueType: 'Double' }}
                loaded={loadedHandler}
            >
                <Inject services={[LineSeries, Boost]} />
                <SeriesCollectionDirective>
                    <SeriesDirective
                        dataSource={{ x: x, y: y }}
                        xName="x"
                        yName="y"
                        type="Line"
                    />
                </SeriesCollectionDirective>
            </ChartComponent>
            <div id="render-time"></div>
        </div>
    );
}

export default App;
ReactDOM.render(<App />, document.getElementById('charts'));
{% endraw %}