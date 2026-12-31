/* ------------------------------------------------------------------
   WIXON STUDY — the six training schools and their course lists.

   Single source of truth. services.html is generated from this file:
       node build/render-services.mjs
   The Contact page reads it directly to fill the school/course selects.
   ------------------------------------------------------------------ */
window.WIXON_SCHOOLS = [
  {
    id: "school-01",
    num: "01",
    name: "School of Computer & Technology",
    navName: "Computer & Technology",
    image: "school-01",
    desc: "Computer basics, MS Office, Excel, Tally, IT fundamentals and office automation.",
    certification: {
      title: "Certification Course in Computer & Technology",
      summary: "Covers computer fundamentals, MS Word, Excel and PowerPoint, advanced Excel, internet and email, Tally and computerised accounting, data entry and office management, and professional documentation and reporting, practised on the software offices actually use."
    },
    courses: [
      "Basic Computer Fundamentals",
      "MS Word, MS Excel and PowerPoint",
      "Advanced Excel",
      "Internet and Email Management",
      "Tally and Accounting Software",
      "Computerised Accounting",
      "Data Entry and Office Management",
      "Professional Documentation and Reporting"
    ]
  },
  {
    id: "school-02",
    num: "02",
    name: "School of Taxation & Finance",
    navName: "Taxation & Finance",
    image: "school-02",
    desc: "Income tax, GST, TDS, accounting, payroll and financial compliance.",
    certification: {
      title: "Certification Course in Taxation & Finance",
      summary: "Covers income tax fundamentals, PAN and TAN processes, individual and business ITR filing, tax computation, TDS and TCS, GST registration and return filing, input tax credit, reconciliation, e-invoicing and e-way bill, and practical tax compliance."
    },
    courses: [
      "Income Tax Fundamentals",
      "PAN and TAN Related Processes",
      "Individual ITR Filing",
      "Business and Professional ITR Filing",
      "Income Tax Computation",
      "TDS and TCS Fundamentals",
      "GST Registration",
      "GST Return Filing – GSTR-1 and GSTR-3B",
      "Input Tax Credit (ITC)",
      "GST Reconciliation",
      "E-Invoicing and E-Way Bill",
      "Practical Tax Compliance"
    ]
  },
  {
    id: "school-03",
    num: "03",
    name: "School of Web & Digital Technology",
    navName: "Web & Digital Technology",
    image: "school-03",
    desc: "Web development, WordPress, e-commerce, SEO and digital marketing.",
    certification: {
      title: "Certification Course in Web & Digital Technology",
      summary: "Covers website development fundamentals, WordPress, HTML, CSS and JavaScript, e-commerce site management, domain and hosting, search engine optimisation, social media marketing, Google Ads, Facebook and Instagram marketing, content creation and lead generation."
    },
    courses: [
      "Website Development Fundamentals",
      "WordPress Website Development",
      "HTML, CSS and JavaScript Fundamentals",
      "E-Commerce Website Management",
      "Domain and Hosting Management",
      "Search Engine Optimisation (SEO)",
      "Social Media Marketing",
      "Google Ads Fundamentals",
      "Facebook and Instagram Marketing",
      "Content Creation and Branding",
      "Lead Generation and Online Business Development"
    ]
  },
  {
    id: "school-04",
    num: "04",
    name: "School of Procurement & Supply Chain",
    navName: "Procurement & Supply Chain",
    image: "school-04",
    desc: "Sourcing, vendor management, purchasing, inventory, logistics and tender management.",
    certification: {
      title: "Certification Course in Logistics & Supply Chain",
      summary: "Covers the full procurement cycle: sourcing and vendor identification, supplier management, requests for quotation and comparative statements, purchase orders, negotiation and cost analysis, inventory and logistics, tenders, vendor documentation, and import and export."
    },
    courses: [
      "Procurement Fundamentals",
      "Vendor Identification and Development",
      "Supplier Management",
      "Request for Quotation (RFQ)",
      "Comparative Statement Preparation",
      "Purchase Order Management",
      "Negotiation and Cost Analysis",
      "Inventory Management",
      "Logistics and Supply Chain Fundamentals",
      "Tendering and Government Procurement",
      "Vendor Documentation and Compliance",
      "Import and Export Fundamentals"
    ]
  },
  {
    id: "school-05",
    num: "05",
    name: "School of Business & Management",
    navName: "Business & Management",
    image: "school-05",
    desc: "Entrepreneurship, HR, payroll, administration and business operations.",
    certification: {
      title: "Certification Course in Business & Management",
      summary: "Covers business management fundamentals, entrepreneurship development, business communication, office administration, HR and payroll management, financial management, business documentation, project management, business development and startup planning."
    },
    courses: [
      "Business Management Fundamentals",
      "Entrepreneurship Development",
      "Business Communication",
      "Office Administration",
      "HR and Payroll Management",
      "Financial Management",
      "Business Documentation",
      "Project Management Fundamentals",
      "Business Development and Marketing",
      "Startup and Business Planning"
    ]
  },
  {
    id: "school-06",
    num: "06",
    name: "School of Professional Development",
    navName: "Professional Development",
    image: "school-06",
    desc: "Communication, interview preparation, workplace skills and career development.",
    certification: {
      title: "Certification Course in Professional Development",
      summary: "Covers professional communication, interview preparation, workplace skills, career development, presentation skills, professional etiquette, personality development, and resume and interview preparation."
    },
    courses: [
      "Professional Communication",
      "Interview Preparation",
      "Workplace Skills",
      "Career Development",
      "Presentation Skills",
      "Professional Etiquette",
      "Personality Development",
      "Resume and Interview Preparation"
    ]
  }
];
