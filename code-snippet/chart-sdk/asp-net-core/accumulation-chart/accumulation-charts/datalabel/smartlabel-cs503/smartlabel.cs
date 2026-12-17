public ActionResult Index()
{
    ViewBag.dataSource = new List<PieChartData>
    {
            new PieChartData { x = "Consumer Electronics and Accessories", y = 30 },
            new PieChartData { x = "Fashion, Apparel and Footwear", y = 25 },
            new PieChartData { x = "Home, Kitchen and Furniture", y = 20 },
            new PieChartData { x = "Health and Personal Care", y = 15 },
            new PieChartData { x = "Books and Stationery", y = 10 }
    };
    return View();
}
public class PieChartData
{
    public string x { get; set; }
    public double y { get; set; }
}
