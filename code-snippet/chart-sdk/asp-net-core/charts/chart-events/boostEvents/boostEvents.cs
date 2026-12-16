public IActionResult Index()
{
    List<ChartData> data = new List<ChartData>();
    Random random = new Random();
    for (int i = 0; i < 100000; i++)
    {
        data.Add(new ChartData { x = i, y = random.NextDouble() * 100 });
    }
    ViewBag.dataSource = data;
    return View();
}

public class ChartData
{
    public double x { get; set; }
    public double y { get; set; }
}
