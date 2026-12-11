{% raw %}
export interface StockData {
    x: Date;
    close: number;
}

export function generateData(pointCount: number): StockData[] {
    const data: StockData[] = [];
    const startDate: number = new Date(2024, 0, 1, 10, 0, 0).getTime();

    for (let i = 0; i < pointCount; i++) {
        const trend = i * 0.02;
        const wave = Math.sin(i / 3) * 8;
        const shortWave = Math.cos(i / 2) * 4;
        let spike = 0;

        if (i % 11 === 0) {
            spike = 12;
        } else if (i % 7 === 0) {
            spike = -8;
        }

        data.push({
            x: new Date(startDate + i * 60 * 1000),
            close: Number((100 + trend + wave + shortWave + spike).toFixed(2))
        });
    }

    return data;
}
{% endraw %}
