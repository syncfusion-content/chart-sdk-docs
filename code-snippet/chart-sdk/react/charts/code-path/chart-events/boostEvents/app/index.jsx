{% raw %}
import * as React from 'react';
import * as ReactDOM from 'react-dom';
import { ChartComponent, SeriesCollectionDirective, SeriesDirective, Inject, LineSeries, Boost } from '@syncfusion/ej2-react-charts';

const data = [];
for (let i = 0; i < 100000; i++) {
    data.push({ x: i, y: Math.random() * 100 });
}

const startTime = performance.now();

function App() {
    const boostStateChangedHandler = (args) => {
        console.log('Boost state changed:', args.isBoosted, args.reason);
    };

    const boostFallbackHandler = (args) => {
        console.warn('Boost fallback:', args.reason, args.message);
    };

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
                boostStateChanged={boostStateChangedHandler}
                boostFallback={boostFallbackHandler}
                loaded={loadedHandler}
            >
                <Inject services={[LineSeries, Boost]} />
                <SeriesCollectionDirective>
                    <SeriesDirective
                        dataSource={data}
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