{% raw %}
import * as React from 'react';
import * as ReactDOM from 'react-dom';
import { ChartComponent, SeriesCollectionDirective, SeriesDirective, Inject, LineSeries, Boost, IBoostStateChangedEventArgs, IBoostFallbackEventArgs } from '@syncfusion/ej2-react-charts';

const data: { x: number; y: number }[] = [];
for (let i = 0; i < 100000; i++) {
    data.push({ x: i, y: Math.random() * 100 });
}

const startTime: number = performance.now();

function App() {
    const boostStateChangedHandler = (args: IBoostStateChangedEventArgs): void => {
        console.log('Boost state changed:', args.isBoosted, args.reason);
    };

    const boostFallbackHandler = (args: IBoostFallbackEventArgs): void => {
        console.warn('Boost fallback:', args.reason, args.message);
    };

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