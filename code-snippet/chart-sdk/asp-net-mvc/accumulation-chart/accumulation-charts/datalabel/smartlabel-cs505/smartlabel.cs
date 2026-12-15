public ActionResult Index()
{
    ViewBag.dataSource = new List<PieChartData>
    {
            new PieChartData { x = "Search Engine Ads", y = 30 },
            new PieChartData { x = "Social Media", y = 24 },
            new PieChartData { x = "Email Campaigns", y = 16 },
            new PieChartData { x = "Affiliate Partners", y = 12 },
            new PieChartData { x = "Events", y = 8 },
            new PieChartData { x = "Print Media", y = 6 },
            new PieChartData { x = "Podcasts", y = 4 }
    };
    return View();
}
public class PieChartData
{
    public string x { get; set; }
    public double y { get; set; }
}
