public ActionResult Index()
{
    Random random = new Random();
    List<List<ChartData>> seriesData = new List<List<ChartData>>();
    for (int s = 0; s < 4; s++)
    {
        List<ChartData> data = new List<ChartData>();
        for (int i = 0; i < 100; i++)
        {
            data.Add(new ChartData { x = i, y = random.NextDouble() * 100 });
        }
        seriesData.Add(data);
    }
    ViewBag.series0 = seriesData[0];
    ViewBag.series1 = seriesData[1];
    ViewBag.series2 = seriesData[2];
    ViewBag.series3 = seriesData[3];
    return View();
}

public class ChartData
{
    public double x;
    public double y;
}