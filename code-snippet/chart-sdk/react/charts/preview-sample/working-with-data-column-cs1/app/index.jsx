{% raw %}
import * as React from 'react';
import * as ReactDOM from 'react-dom';
import { ChartComponent, SeriesCollectionDirective, SeriesDirective, Inject, LineSeries, Boost } from '@syncfusion/ej2-react-charts';

const count = 100000;
const x = new Float64Array(count);
const y = new Float64Array(count);

for (let i = 0; i < count; i++) {
    x[i] = i;
    y[i] = Math.random() * 100;
}

const startTime = performance.now();

function App() {
    const loadedHandler = () => {
        const renderTime = (performance.now() - startTime).toFixed(2);
        const timeElement = document.getElementById('render-time');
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