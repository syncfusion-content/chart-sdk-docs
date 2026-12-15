public IActionResult Index()
{
    Random random = new Random();
    for (int s = 1; s <= 4; s++)
    {
        List<ChartData> data = new List<ChartData>();
        for (int i = 0; i < 100; i++)
        {
            data.Add(new ChartData { x = i, y = random.NextDouble() * 100 });
        }
        ViewData["dataSource" + s] = data;
    }
    return View();
}

public class ChartData
{
    public double x { get; set; }
    public double y { get; set; }
}
