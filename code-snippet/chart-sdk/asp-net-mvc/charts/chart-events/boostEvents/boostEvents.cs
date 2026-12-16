public ActionResult Index()
{
    List<ChartData> chartData = new List<ChartData>();
    Random random = new Random();
    for (int i = 0; i < 100000; i++)
    {
        chartData.Add(new ChartData { x = i, y = random.NextDouble() * 100 });
    }
    ViewBag.dataSource = chartData;
    return View();
}

public class ChartData
{
    public double x;
    public double y;
}