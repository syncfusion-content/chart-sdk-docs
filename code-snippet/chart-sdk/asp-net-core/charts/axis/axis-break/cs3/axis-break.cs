public IActionResult Index()
        {
            List<SalesData> chartData = new List<SalesData>
            {
                new SalesData { month = "Jan", sales = 20 },
                new SalesData { month = "Feb", sales = 35 },
                new SalesData { month = "Mar", sales = 90 },
                new SalesData { month = "Apr", sales = 110 },
                new SalesData { month = "May", sales = 130 },
                new SalesData { month = "Jun", sales = 145 }
            };
            ViewBag.dataSource = chartData;
            ChartBorder border = new ChartBorder();
            border.Color = "#FF4081";
            border.Width = 2;
            ViewBag.border = border;
            return View();
        }
        public class SalesData
        {
            public string month;
            public double sales;
        }
