public ActionResult Index()
{
    ViewBag.dataSource = new List<PieChartData>
    {
            new PieChartData { x = "Telecommunications", y = 26 },
            new PieChartData { x = "Infrastructure Modernization", y = 22 },
            new PieChartData { x = "Cybersecurity Operations", y = 18 },
            new PieChartData { x = "Administration", y = 14 },
            new PieChartData { x = "Internationalization Projects", y = 12 },
            new PieChartData { x = "Research", y = 8 }
    };
    return View();
}
public class PieChartData
{
    public string x { get; set; }
    public double y { get; set; }
}
