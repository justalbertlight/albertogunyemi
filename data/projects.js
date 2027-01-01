/* ------------------------------------------------------------------
   PROJECTS
   Each project is one block between { and }. To add a project:
   1. Copy a whole block (from { to the closing }, including the comma).
   2. Paste it below the last block and change the text.
   3. Give it a new unique "id" (lowercase, no spaces) and an "order" number.
   Links left empty ("") do not show. Charts with empty "labels" do not show.
   Set  visible: false  to hide a project without deleting it.
------------------------------------------------------------------- */
window.PROJECTS = [
  {
    id: "cafe-sales",
    order: 1,
    visible: true,
    featured: true,
    title: "Café Sales: Cleaning and Dashboard Analysis",
    tools: ["Microsoft Excel", "Formulas", "Pivot tables", "Charts", "Dashboard"],
    headline: "Cleaned 10,000 messy transactions in Excel, recovered 1,951 missing values and found that Salad earns about 21% of revenue.",
    cover: { src: "assets/projects/cafe-sales-dashboard.png", alt: "Café sales dashboard in Excel with headline figures and six charts" },
    hero: { question: 0, chart: 0, caption: "Café Sales: Salad brought in $19,095 of $89,096 in revenue." },
    overview: "A café manager wants to know what sells, when it sells, how customers pay and how to grow sales. I took a deliberately messy sales file from profiling through cleaning, analysis, a dashboard and recommendations.",
    dataset: "Cafe Sales: Dirty Data for Cleaning Training (Kaggle). It is synthetic data: 10,000 transactions with item, quantity, price, total, payment method, location and date, containing blank, ERROR and UNKNOWN values.",
    method: [
      "Profiled every column, counting blank, ERROR, UNKNOWN and valid values.",
      "Confirmed all 10,000 transaction IDs were unique and kept the raw sheet unchanged.",
      "Built a price list and used Quantity × Price = Total to recover 527 prices, 456 quantities and 479 totals.",
      "Recovered 489 item names where the price pointed to only one product. Shared prices stayed Unknown.",
      "Checked the sales maths (0 failed rows) and logged the before and after missing counts.",
      "Summarised the clean data with pivot tables and built a dashboard."
    ],
    questions: [
      { q: "Q1. Which items earn the most and sell the most?",
        finding: "Salad earned the most ($19,095, about 21% of revenue). Among identified items, Coffee sold the most units (3,904) but ranked sixth of eight by revenue because of its low price.",
        takeaway: "Popularity and revenue are different things, so track both.",
        charts: [
          { title: "Revenue by item (identified items)", type: "bar", format: "usd", horizontal: true,
            labels: ["Salad","Sandwich","Smoothie","Juice","Cake","Coffee","Tea","Cookie"],
            datasets: [{ label: "Revenue", data: [19095,13716,13344,10515,10404,7808,5475,3598] }] },
          { title: "Units sold by item (identified items)", type: "bar", horizontal: true,
            labels: ["Coffee","Salad","Tea","Cookie","Juice","Cake","Sandwich","Smoothie"],
            datasets: [{ label: "Units", data: [3904,3819,3650,3598,3505,3468,3429,3336] }] }
        ] },
      { q: "Q2. How do sales change by month and day?",
        finding: "Monthly revenue stayed between about $6,600 and $7,400. February was lowest in total but normal per day, since it is a short month. Wednesday was the lowest day, about 6% below Thursday. Sales with no date are left out of these charts.",
        takeaway: "Demand is steady, with only a slight midweek dip.",
        charts: [
          { title: "Revenue by month", type: "bar", format: "usd",
            labels: ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"],
            datasets: [{ label: "Revenue", data: [7254,6644,7216,7179,6957.5,7353,6877.5,7112.5,6871,7314,6967,7177] }] },
          { title: "Revenue by day of the week", type: "bar", format: "usd",
            labels: ["Sun","Mon","Tue","Wed","Thu","Fri","Sat"],
            datasets: [{ label: "Revenue", data: [12287.5,12140,12039.5,11680.5,12401.5,12334,12039.5] }] }
        ] },
      { q: "Q3. How do customers pay, and where do they eat?",
        finding: "Where payment was recorded, cash (33.1%), credit card (33.3%) and digital wallet (33.6%) were almost equal. Where location was recorded, in-store and takeaway were each about 50%.",
        takeaway: "Location is missing for about 40% of sales and payment for 32%, so these splits describe recorded sales only.",
        charts: [
          { title: "Transactions by payment method (recorded only)", type: "bar",
            labels: ["Cash","Credit Card","Digital Wallet"], datasets: [{ label: "Transactions", data: [2258,2273,2291] }] },
          { title: "Transactions by location (recorded only)", type: "bar",
            labels: ["In-store","Takeaway"], datasets: [{ label: "Transactions", data: [3017,3022] }] }
        ] }
    ],
    recommendations: [
      "Test a salad and drink combo for one month and compare salad and combo revenue with before.",
      "Try a Wednesday offer for four to six weeks and track Wednesday revenue.",
      "Make payment method and location compulsory at the till, and check missing entries weekly."
    ],
    limitations: [
      "The data is synthetic and does not describe a real café.",
      "There are no cost figures, so profit cannot be measured.",
      "Payment, location and some item names and dates are missing.",
      "Each row records one item, so buying combinations cannot be studied."
    ],
    links: { sheet: "", dataset: "https://www.kaggle.com/datasets/ahmedmohamed2003/cafe-sales-dirty-data-for-cleaning-training", github: "https://github.com/albertogunyemi/cafe-sales-project", powerbi: "" },
    screenshots: [ { src: "assets/projects/cafe-sales-dashboard.png", alt: "Café sales dashboard built in Excel" } ]
  }

  ,{
    id: "maven-roasters",
    order: 2,
    visible: true,

    title: "Maven Roasters: Coffee Shop Sales Analysis",
    tools: ["Google Sheets", "Pivot tables", "Formulas", "Dashboard"],
    headline: "Revenue per day more than doubled in six months, and four product types bring in 44.5% of sales.",

    /* Shows the chart in the top section of the page: question 0, chart number 1 */
    hero: {
      question: 0,
      chart: 1,
      caption: "Maven Roasters: revenue per day rose from $2,635 in January to $5,550 in June."
    },

    overview: "I analysed six months of sales data from Maven Roasters, a coffee shop business with three New York locations (Astoria, Hell’s Kitchen and Lower Manhattan), to answer four business questions about sales growth, busiest days, peak hours and best-selling products.",

    dataset: "Maven Analytics Coffee Shop Sales: more than 149,000 rows. Each row is one sales transaction. The columns are transaction_id, transaction_date, transaction_time, transaction_qty, store_id, store_location, product_id, unit_price, product_category, product_type and product_detail, plus a Revenue column I added.",

    method: [
      // Add a line here if you cleaned the data, for example:
      // "Checked the data for blanks, duplicates and inconsistent formats, and fixed ...",
      "Added a Revenue column to the dataset.",
      "Used the transaction date and time columns to group sales by month, day of the week and hour of the day.",
      "Built a pivot table for each business question.",
      "Combined the results into a dashboard."
    ],

    questions: [
      {
        q: "Q1. How are sales trending over time?",
        finding: "Monthly revenue grew from $81,678 in January to $166,486 in June, for a six-month total of $698,812. February looks like a 6.77% drop from January, but that is a calendar effect: February has only 28 days. Revenue per day actually rose from $2,635 in January to $2,719 in February, and reached $5,550 per day by June, more than double January.",
        takeaway: "The business is growing strongly. Compare months by revenue per day rather than monthly totals, or shorter months look like declines.",
        /* Monthly figures are rounded to the nearest dollar. Check them against your pivot table. */
        charts: [
          {
            title: "Revenue by month",
            type: "bar",
            format: "usd",
            labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"],
            datasets: [{ label: "Revenue", data: [81678, 76145, 98835, 118942, 156728, 166486] }]
          },
          {
            title: "Revenue per day, by month",
            type: "line",
            format: "usd",
            labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"],
            datasets: [{ label: "Revenue per day", data: [2635, 2719, 3188, 3965, 5056, 5550] }]
          }
        ]
      },
      {
        q: "Q2. Which days of the week are busiest?",
        finding: "Traffic is very even across the week: each day accounts for between 13.75% and 14.55% of transactions. Friday (21,701) and Thursday (21,654) have the most transactions. Monday brings in the most revenue ($101,677). Saturday is the slowest, with 20,510 transactions and $96,894 in revenue.",
        takeaway: "There is no truly quiet day, so staffing does not need big swings across the week. Monday earns the most revenue without leading in transactions, which suggests larger purchases and is worth a closer look. The weaker Saturday may reflect the commuter routines of this area, though the data alone cannot confirm that.",
        /* To show a chart: fill in labels and data from your pivot table, then save.
           Example labels: ["Mon","Tue","Wed","Thu","Fri","Sat","Sun"] */
        charts: [
          {
            title: "Transactions by day of the week",
            type: "bar",
            labels: [],
            datasets: [{ label: "Transactions", data: [] }]
          }
        ]
      },
      {
        q: "Q3. When do customers buy, and how do the three stores differ?",
        finding: "All three stores peak in the morning rush, between 7:00 and 10:59 AM, and the single busiest hour is 10:00 AM with 18,545 transactions. After that the stores diverge. Astoria stays steady until 7:00 PM and has no trading at 6:00 AM or 8:00 PM. Hell’s Kitchen has the strongest morning surge and stays open until 8:00 PM. Lower Manhattan drops sharply after 5:00 PM, down to 125 transactions by 7:00 PM.",
        takeaway: "Put the most staff on between 7 and 11 AM at every location. Lower Manhattan’s evening hours bring in very little, so it is worth reviewing whether they pay for themselves.",
        /* Example labels: ["6","7","8","9","10","11","12", ... "20"]; one dataset per store */
        charts: [
          {
            title: "Transactions by hour of the day, by store",
            type: "line",
            labels: [],
            datasets: [
              { label: "Astoria", data: [] },
              { label: "Hell’s Kitchen", data: [] },
              { label: "Lower Manhattan", data: [] }
            ]
          }
        ]
      },
      {
        q: "Q4. Which products matter most?",
        finding: "The top four product types (Barista Espresso, Brewed Chai tea, Hot chocolate and Gourmet brewed coffee) generate 44.5% of total revenue. Hot chocolate and Premium Beans earn a lot of revenue for the number of units sold. At the bottom sit Green beans, Green tea, House blend beans and Clothing.",
        takeaway: "Keep the top four always in stock and well promoted. Review the bottom performers for removal or bundling, and give extra promotion to high-earning items, since each sale does more for revenue.",
        charts: [
          {
            title: "Revenue by product type",
            type: "bar",
            format: "usd",
            horizontal: true,
            labels: [],
            datasets: [{ label: "Revenue", data: [] }]
          }
        ]
      }
    ],

    recommendations: [
      "Concentrate staffing on 7:00 to 11:00 AM at all three stores.",
      "Review Lower Manhattan’s evening opening hours.",
      "Protect and promote the four top-earning product types, and review the bottom performers.",
      "Report monthly performance as revenue per day, not just monthly totals."
    ],

    limitations: [
      "The data covers six months only, so seasonal patterns, such as winter versus summer drinks, cannot be judged.",
      "There is no cost or profit data, so “best-selling” here means highest revenue, not highest profit."
    ],

    /* Leave a link as "" and it will not show. Paste your links between the quotation marks. */
    links: {
      sheet: "",      // view-only Google Sheets link
      dataset: "",    // link to the Maven Analytics dataset page
      github: "",
      powerbi: ""
    },

    /* Screenshots: save your images in assets/projects/ with these exact names
       (or change the names here). Any image that is not found is simply not shown. */
    screenshots: [
      { src: "assets/projects/maven-roasters-1.png", alt: "Maven Roasters dashboard in Google Sheets, overview" },
      { src: "assets/projects/maven-roasters-2.png", alt: "Maven Roasters dashboard in Google Sheets, product and store breakdown" }
    ]
  }

  ,{
    id: "nyc-airbnb",
    order: 3,
    visible: true,

    title: "New York City Airbnb Market Analysis",
    tools: ["Microsoft Excel", "Power Query", "PostgreSQL", "SQL", "Power BI", "DAX"],
    headline: "Analysed 48,895 Airbnb listings across 221 New York City neighbourhoods to investigate listing distribution, pricing, host activity and availability.",

    /* Hero chart uses the documented average prices by room type. */
    hero: {
      question: 4,
      chart: 0,
      caption: "Average listing price by room type: entire homes and apartments had the highest average price."
    },

    overview: "I analysed the 2019 New York City Airbnb Open Data dataset to understand how listings are distributed across neighbourhoods, how prices differ by room type and location, and what the data reveals about host activity, availability and customer reviews. The project followed an end-to-end workflow from data inspection and cleaning to PostgreSQL, SQL analysis and Power BI reporting.",

    dataset: "New York City Airbnb Open Data (2019), containing 48,895 listing records and 16 columns. The dataset includes listing and host identifiers, neighbourhood information, room type, price, minimum nights, review counts, review dates and listing availability.",

    method: [
      "Inspected the dataset in Microsoft Excel and Power Query, reviewing its structure, column meanings, missing values, duplicates, unusual values and data types.",
      "Investigated missing review dates and monthly review figures, retaining listings where missing information did not make the record unusable.",
      "Investigated unusual listing descriptions and extreme prices and minimum-night requirements rather than automatically treating every unusual value as an error.",
      "Created a price_clean field in which zero prices were represented as NULL, preserving the original price field for reference.",
      "Retained all 48,895 listing records and exported the prepared dataset as CSV.",
      "Created the airbnb_analysis database in PostgreSQL, imported the cleaned data into the listings table, and validated the record count and uniqueness of listing IDs.",
      "Used SQL to answer ten business questions with filtering, grouping, aggregation, distinct counts, ranking and correlation analysis.",
      "Loaded the cleaned CSV into Power BI as Airbnb_Clean, checked data types, created DAX measures and developed report visuals for the analysis."
    ],

    questions: [
      {
        q: "Q1. Which neighbourhoods have the most Airbnb listings?",
        finding: "Listings were grouped by neighbourhood and ranked by count. Williamsburg had the highest number of listings, with 3,920.",
        takeaway: "Listing concentration helps show where Airbnb supply is most heavily represented in the dataset. Listing count describes supply, not booking demand or profitability.",
        charts: []
      },
      {
        q: "Q2. Which room types are most common?",
        finding: "Entire homes and apartments accounted for 25,409 listings, private rooms for 22,326, and shared rooms for 1,160, making 48,895 listings in total. Entire homes and apartments were the largest category, while shared rooms were a relatively small part of the dataset.",
        takeaway: "The distribution shows which accommodation formats make up most of the available listings. It does not, by itself, show which room type receives the most bookings.",
        charts: [
          {
            title: "Listings by room type",
            type: "bar",
            labels: ["Entire home/apt", "Private room", "Shared room"],
            datasets: [{ label: "Listings", data: [25409, 22326, 1160] }]
          }
        ]
      },
      {
        q: "Q3. How do listing prices vary across neighbourhoods?",
        finding: "Average listing prices were calculated for neighbourhoods to compare geographic price patterns. The analysis also considered listing counts because averages based on very small groups can be misleading.",
        takeaway: "Neighbourhood average prices should be interpreted alongside the number of listings in each area. A high average from one or two listings is not strong evidence of a generally expensive market.",
        charts: []
      },
      {
        q: "Q4. Which neighbourhoods have the highest average listing prices?",
        finding: "The highest reported averages included Fort Wadsworth ($800.00), Woodrow ($700.00), Tribeca ($490.64), Sea Gate ($487.86), Riverdale ($442.09), Prince's Bay ($409.50) and Battery Park City ($367.56). Fort Wadsworth had only one listing and Woodrow had a very small sample. Tribeca's average was based on 177 listings, providing a larger comparison group.",
        takeaway: "Do not rank neighbourhoods by average price alone. Consider sample size before interpreting an area as generally expensive.",
        charts: []
      },
      {
        q: "Q5. How does room type relate to listing prices?",
        finding: "Average prices were $211.81 for entire homes and apartments, $89.81 for private rooms and $70.25 for shared rooms. Entire homes and apartments had the highest average price, while shared rooms had the lowest.",
        takeaway: "Accommodation type is associated with clear differences in average listing price, although location and other listing characteristics may also contribute to those differences. This analysis does not establish causation.",
        charts: [
          {
            title: "Average listing price by room type",
            type: "bar",
            format: "usd",
            labels: ["Entire home/apt", "Private room", "Shared room"],
            datasets: [{ label: "Average price", data: [211.81, 89.81, 70.25] }]
          }
        ]
      },
      {
        q: "Q6. Which hosts have the most listings?",
        finding: "Listings were grouped by host ID and ranked by listing count. The leading host in the results managed 327 listings, followed by hosts with 232, 121, 103 and 96 listings.",
        takeaway: "The results show that some hosts manage substantially larger listing portfolios than others. Host ID was used to group listings consistently.",
        charts: []
      },
      {
        q: "Q7. How many listings were available throughout the year?",
        finding: "A total of 1,295 listings had an availability_365 value of 365 days, representing approximately 2.65% of the 48,895 listings.",
        takeaway: "The availability field measures days available for booking, not days booked. It should not be interpreted as occupancy.",
        charts: []
      },
      {
        q: "Q8. Which neighbourhoods have the greatest listing availability?",
        finding: "Some of the highest reported average availability values were Fort Wadsworth (365 days), Co-op City (364), Willowbrook (351), Eastchester (333.46) and Richmondtown (300). Fort Wadsworth had only one listing, so its average is based on a very small sample.",
        takeaway: "Compare neighbourhood availability alongside listing counts. Small samples can produce extreme averages that may not represent the wider area.",
        charts: []
      },
      {
        q: "Q9. What relationship exists between review counts and listing availability?",
        finding: "PostgreSQL's CORR() function returned a Pearson correlation coefficient of 0.1720 between number_of_reviews and availability_365. This indicates a weak positive linear relationship in this dataset.",
        takeaway: "The correlation does not establish that reviews cause availability to increase. Other listing characteristics may influence both variables.",
        charts: []
      },
      {
        q: "Q10. Are there unusual prices or minimum-night requirements?",
        finding: "The investigation identified 11 listings with zero prices, three listings priced at $10,000, and unusually high minimum-night requirements, including values of 1,250, 1,000 and 999 nights. Zero prices were represented as NULL in price_clean, while other unusual values were retained for investigation rather than automatically deleted.",
        takeaway: "Outliers need context. Retaining unusual observations while documenting their effect helps avoid removing potentially meaningful records without evidence.",
        charts: []
      }
    ],

    recommendations: [
      "Use listing counts alongside neighbourhood average prices so that areas with very small samples are not over-interpreted.",
      "Treat the room-type price differences as descriptive patterns, not proof that room type alone determines price.",
      "Distinguish listing availability from actual bookings and occupancy when interpreting availability metrics.",
      "Investigate unusual prices and minimum-night requirements before deciding whether they should be excluded from a particular analysis.",
      "Use the findings as a 2019 market snapshot rather than as a description of today's New York City Airbnb market."
    ],

    limitations: [
      "The dataset represents Airbnb listings from 2019 and does not describe the current market.",
      "Some review-related fields were missing, limiting the information available for review analysis.",
      "Unusually high prices and minimum-night requirements may influence averages and require careful interpretation.",
      "Some neighbourhood averages were based on very small listing samples.",
      "The correlation between review count and availability is weak and does not establish causation.",
      "Availability is not the same as occupancy, bookings or revenue. The dataset does not contain all the information needed to assess operating costs or profitability."
    ],

    links: {
      sheet: "",
      dataset: "",
      github: "",
      powerbi: ""
    },

    /* Add actual dashboard screenshots to assets/projects/ and list them here when ready. */
    screenshots: []
  }

  /* TEMPLATE FOR THE NEXT PROJECT: copy from here, remove the slashes, and add a comma after the block above.
  ,{
    id: "my-sql-project",
    order: 2,
    visible: true,
    title: "",
    tools: ["SQL"],
    headline: "",
    overview: "",
    dataset: "",
    method: [""],
    questions: [
      { q: "Q1. ...", finding: "", takeaway: "", charts: [] }
    ],
    recommendations: [""],
    limitations: [""],
    links: { sheet: "", dataset: "", github: "", powerbi: "" },
    screenshots: []
  }
  */
];
