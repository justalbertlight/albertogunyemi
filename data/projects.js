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
    id: "maven-roasters",
    order: 1,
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
