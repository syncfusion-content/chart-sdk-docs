public ActionResult Index()
{
    ViewBag.dataSource = new List<PieChartData>
    {
            new PieChartData { x = "Housing, Rent and Home Maintenance", y = 32 },
            new PieChartData { x = "Food, Groceries and Dining Out", y = 18 },
            new PieChartData { x = "Transportation and Fuel", y = 14 },
            new PieChartData { x = "Healthcare and Insurance Premiums", y = 11 },
            new PieChartData { x = "Education", y = 9 },
            new PieChartData { x = "Entertainment and Streaming Services", y = 8 },
            new PieChartData { x = "Savings", y = 8 }
    };
    return View();
}
public class PieChartData
{
    public string x { get; set; }
    public double y { get; set; }
}
