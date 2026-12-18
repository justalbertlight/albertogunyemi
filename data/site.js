/* ------------------------------------------------------------------
   SITE CONTENT
   Edit the text between the quotation marks. Keep the commas and brackets.
   Leave a link empty ("") and it will not show on the page.
------------------------------------------------------------------- */
window.SITE = {
  name: "Albert Ogunyemi",
  headline: "Junior Data Analyst | Google Sheets, Excel, Python",
  pitch: "I turn raw sales and operations data into clear answers about what’s working, what isn’t, and what to do next.",
  openTo: "Open to junior data analyst roles, remote or in Lagos, Nigeria.",

  email: "profalbert1st@gmail.com",
  emailLabel: "Send an email",      // the words on the email button
  linkedin: "https://www.linkedin.com/in/albert-ogunyemi-8806b0229/",
  github: "",                       // paste your GitHub profile link here when ready

  /* Which project's chart shows at the top of the page: use that project's "id".
     That project must have a "hero" block in data/projects.js. */
  heroProject: "maven-roasters",

  cv: "assets/cv.pdf",              // put your CV in the assets folder with this exact name
  photo: "assets/profile.jpg",      // put your photo in the assets folder with this exact name
  photoAlt: "Portrait of Albert Ogunyemi",

  bio: [
    "I’m a junior data analyst who works with Google Sheets, Excel and Python, and is building SQL and Power BI skills through hands-on projects on real datasets. My first project analysed more than 149,000 sales records from a New York coffee chain to find out when, where and what customers buy, and what the business should do about it.",
    "I also have a background in teaching Mathematics, Coding and Computing. It gave me the habit of breaking a messy problem into clear steps, and the discipline of explaining findings so that someone with no technical background can act on them.",
    "I’m looking for a junior analyst role where I can keep learning while contributing from day one."
  ],

  process: [
    { step: "Ask",       text: "Start from the business question." },
    { step: "Clean",     text: "Check and prepare the data." },
    { step: "Analyse",   text: "Summarise, compare and chart." },
    { step: "Recommend", text: "Say what to do next." }
  ],

  /* status: "" = nothing shown, or write a short tag such as "Learning" */
  skills: [
    { name: "Google Sheets and Excel", status: "",
      detail: "Pivot tables, formulas, data cleaning, calculated columns and dashboards." },
    { name: "Python", status: "",
      detail: "Data manipulation and analysis, backed by the DataCamp Python Data Associate certification." },
    { name: "SQL", status: "Learning",
      detail: "Project in progress. This entry will list the queries I use once it is published." },
    { name: "Power BI", status: "Learning",
      detail: "Project in progress. This entry will describe the dashboard once it is published." },
    { name: "Data literacy", status: "",
      detail: "Reading, working with and questioning data. DataCamp Data Literacy certified." },
    { name: "Communication", status: "",
      detail: "Explaining findings in plain language. EF SET English Certificate, 65/100 (C1 Advanced)." }
  ],

  certifications: [
    { title: "Python Data Associate", issuer: "DataCamp", date: "Sep 2026",
      link: "https://www.datacamp.com/certificate/PDA0011952800701" },
    { title: "Data Literacy", issuer: "DataCamp", date: "Sep 2026",
      link: "https://www.datacamp.com/skill-verification/DL0034552800225" },
    { title: "AI Fundamentals", issuer: "DataCamp", date: "Apr 2026",
      link: "https://www.datacamp.com/skill-verification/AIF0028159843139" },
    { title: "English Certificate, 65/100 (C1 Advanced)", issuer: "EF SET", date: "Mar 2026",
      link: "https://cert.efset.org/en/M8hAVu" },
    { title: "Professional Foundation Skills, badges PF1 to PF5", issuer: "ALX Africa", date: "",
      link: "" }
    // If ALX gives you a public link to your badges, paste it between the quotation marks above.
  ]
};
