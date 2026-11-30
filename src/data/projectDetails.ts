export interface DetailedProject {
  id: string;
  title: string;
  subtitle: string;
  category: string;
  role: string;
  company: string;
  overview: string;
  technologies: string[];
  keyContributions: string[];
  featuresDeveloped: {
    title: string;
    description: string;
  }[];
  confidentialNotice?: string;
  github?: string;
  live?: string;
}

export const projectDetailsData: Record<string, DetailedProject> = {
  // ================= COMPANY PROJECTS =================
  "teesha-diamond": {
    id: "teesha-diamond",
    title: "Teesha Diamond Preneur",
    subtitle: "Partner Onboarding & Product Management Dashboard",
    category: "Full-Stack Development",
    role: "Software Engineer Trainee",
    company: "IZZKI Tech Solution Pvt. Ltd.",
    overview:
      "Teesha Diamond Preneur is a web platform built to manage partner registrations and product catalogues. It gives admins and partners clear dashboards to verify KYC documents, add and manage jewellery products, and handle customized customer orders smoothly.",
    technologies: [
      "Frontend Development",
      "Backend APIs",
      "Dashboard UI",
      "Workflow Automation",
      "REST APIs"
    ],
    keyContributions: [
      "Built clean, responsive dashboards for both Admins and Partners.",
      "Created a step-by-step partner onboarding and KYC verification flow.",
      "Implemented product catalogue features to easily add, edit, and view items.",
      "Built a custom-order interface allowing orders tailored by size, shape, and specifications.",
      "Tested and debugged the application to ensure stable performance and accurate data."
    ],
    featuresDeveloped: [
      {
        title: "Partner Onboarding & KYC Verification",
        description:
          "Partners can register, upload their KYC details, and see their verification status updated in real time by the admin."
      },
      {
        title: "Product Catalogue Management",
        description:
          "Admins and partners can add new jewellery products, edit existing items, update details, and view current listings easily."
      },
      {
        title: "Custom Order Interface",
        description:
          "Customers can place customized orders tailored to specific requirements such as size, diamond shape, and metal type."
      },
      {
        title: "Admin Operations Dashboard",
        description:
          "A centralized dashboard for admins to oversee partner requests, review orders, and manage daily business operations."
      }
    ],
    confidentialNotice:
      "This is a confidential company project developed at IZZKI Tech Solution Pvt. Ltd. Source code, database architecture, and private business data are protected under Non-Disclosure Agreements (NDA)."
  },

  "izzki-crm": {
    id: "izzki-crm",
    title: "IZZKI Multi-Tenant CRM",
    subtitle: "Multi-Tenant Business CRM with Leads, Orders & Module Control",
    category: "Full-Stack & Multi-Tenant Architecture",
    role: "Software Engineer Trainee",
    company: "IZZKI Tech Solution Pvt. Ltd.",
    overview:
      "IZZKI CRM is a multi-tenant business platform designed to handle daily business operations in one place. Different companies (tenants) get their own secure logins and private workspaces. Admins can turn specific modules (Leads, Deals, Estimates, Orders, Vendors, WhatsApp) on or off for any tenant using backend endpoints. The system converts qualified leads directly into deals, and approved estimates directly into orders.",
    technologies: [
      "Multi-Tenant System",
      "Module Control",
      "REST APIs",
      "Lead to Deals",
      "Estimates & Invoicing",
      "Kanban Order Management",
      "Vendor Management",
      "WhatsApp Messaging"
    ],
    keyContributions: [
      "Built a multi-tenant setup where each client company has its own secure login and private workspace.",
      "Implemented API endpoints to easily turn modules on or off for different tenants based on their plan.",
      "Created the Leads & Deals pipeline: tracked customer inquiries, managed discussions, and converted leads into active deals.",
      "Built the Estimates-to-Orders flow: generated price estimates and automatically converted approved estimates into orders.",
      "Developed a visual Kanban order board to track orders from creation to vendor assignment and completion.",
      "Integrated WhatsApp messaging for direct client communication and bulk announcements."
    ],
    featuresDeveloped: [
      {
        title: "Multi-Tenant Logins & Workspaces",
        description:
          "Each client company logs into their own isolated workspace with their own users, data, and business settings."
      },
      {
        title: "Module Toggle via Endpoints",
        description:
          "Admins can easily turn features (like Leads, Invoices, Vendors, or WhatsApp) on or off for any tenant using API endpoints."
      },
      {
        title: "Lead & Deals Pipeline",
        description:
          "Track customer leads from first inquiry through discussions, and automatically convert qualified leads into active deals."
      },
      {
        title: "Estimates to Orders Conversion",
        description:
          "Create custom price estimates for clients. Once approved, the estimate converts directly into a new order."
      },
      {
        title: "Vendor Management & Order Tracking",
        description:
          "Track orders on a visual Kanban board across stages (Order Created, Vendor Assigned, In Progress, Ready) with vendor details."
      },
      {
        title: "WhatsApp Direct & Bulk Messaging",
        description:
          "Send direct 1-on-1 messages to customers and run broadcast campaigns for promotions and updates."
      }
    ],
    confidentialNotice:
      "This is a proprietary enterprise SaaS platform developed at IZZKI Tech Solution Pvt. Ltd. Multi-tenant database schemas, API architecture, and client production instances are strictly confidential and protected under Non-Disclosure Agreements (NDA)."
  },

  "teesha-crm-microservices": {
    id: "teesha-crm-microservices",
    title: "Teesha Microservices",
    subtitle: "Jewellery Retail CRM for Leads, Custom Estimates & Order Tracking",
    category: "Full-Stack Development",
    role: "Software Engineer Trainee",
    company: "IZZKI Tech Solution Pvt. Ltd.",
    overview:
      "Teesha Microservices is a retail jewellery CRM created to streamline sales and order handling. It tracks customer leads from first contact to store visits, calculates custom price estimates based on gold and diamond values, and tracks orders through a visual Kanban pipeline until delivery.",
    technologies: [
      "Microservices",
      "CRM Architecture",
      "REST APIs",
      "Lead to Customer Flow",
      "Price Estimator",
      "Kanban Order Board",
      "WhatsApp Alerts"
    ],
    keyContributions: [
      "Built lead capture to track customer journeys from first contact to store visits.",
      "Created automatic lead-to-customer conversion when a customer confirms an order.",
      "Developed dynamic estimate and billing calculations based on gold weight and diamond rates.",
      "Constructed visual Kanban order tracking from order creation through vendor consignment to delivery.",
      "Added WhatsApp messaging to send automated estimates, reminders, and repair updates to customers."
    ],
    featuresDeveloped: [
      {
        title: "Lead-to-Customer Pipeline",
        description:
          "Captures customer inquiries and tracks stages (New, Contacted, Visited, Converted) into active customer profiles."
      },
      {
        title: "Gold & Diamond Price Estimator",
        description:
          "Calculates accurate item prices based on gold purity, gold value, diamond value, and prints clean estimates."
      },
      {
        title: "Kanban Order Board",
        description:
          "Tracks jewellery orders step-by-step: Order Created, Consignment Stock, and In-Progress Fulfillment."
      },
      {
        title: "Customer Reminders & WhatsApp Alerts",
        description:
          "Sends automated WhatsApp notifications for follow-ups, pending repairs, and special occasions like birthdays and anniversaries."
      }
    ],
    confidentialNotice:
      "This is a confidential enterprise microservices project developed at IZZKI Tech Solution Pvt. Ltd. System endpoints, internal database structures, and client transaction records are strictly proprietary."
  },

  // ================= PERSONAL PROJECTS =================
  "social-pulse": {
    id: "social-pulse",
    title: "Social Pulse Analyzer",
    subtitle: "Social Media Sentiment Analysis & Trend Visualization Dashboard",
    category: "Data Analytics & Python",
    role: "Developer & Data Analyst",
    company: "Personal Project",
    overview:
      "Social Pulse Analyzer is a data analytics platform designed to analyze public sentiment and trending topics from online discussions. It cleans raw social media text, performs sentiment classification, and visualizes positive, negative, and neutral sentiment trends through an interactive dashboard.",
    technologies: [
      "Python",
      "Streamlit",
      "FastAPI",
      "Data Analysis",
      "NLP",
      "Data Visualization"
    ],
    keyContributions: [
      "Extracted, cleaned, and processed a large dataset of over 10,000+ tweets.",
      "Built natural language text processing and sentiment classification pipelines in Python.",
      "Developed an interactive dashboard in Streamlit connected to FastAPI backend services.",
      "Created visual analytics for sentiment distributions, hashtag trends, and topic engagement."
    ],
    featuresDeveloped: [
      {
        title: "Sentiment Classification & Breakdown",
        description:
          "Categorizes social media posts into positive, negative, and neutral sentiments with percentage breakdowns and charts."
      },
      {
        title: "High-Volume Data Processing",
        description:
          "Cleans, filters, and analyzes 10K+ tweets efficiently to uncover user sentiment patterns."
      },
      {
        title: "Interactive Streamlit Dashboard",
        description:
          "Visual charts and topic search controls allow users to filter discussions by keyword, sentiment type, and volume."
      },
      {
        title: "FastAPI Data Endpoints",
        description:
          "Lightweight API backend that serves pre-computed sentiment metrics and trend statistics quickly to the dashboard."
      }
    ],
    github: "https://github.com/ShrutiKolpyakwar/Social-Pulse-Analyzer"
  },

  "placement-analytics": {
    id: "placement-analytics",
    title: "Student Placement Analytics Dashboard",
    subtitle: "Campus Placement Statistics, Hiring Trends & Salary Analytics",
    category: "Data Analytics & Power BI",
    role: "Data Analyst",
    company: "Academic / Personal Project",
    overview:
      "Student Placement Analytics Dashboard is an interactive Power BI report built to analyze college placement statistics, salary packages, and company recruitment trends across different engineering branches.",
    technologies: [
      "Power BI",
      "Microsoft Excel",
      "DAX Formulas",
      "Data Cleaning",
      "KPI Dashboards"
    ],
    keyContributions: [
      "Cleaned, organized, and transformed raw student placement records in Microsoft Excel.",
      "Imported and modeled datasets into Power BI for multi-dimensional performance analysis.",
      "Created custom DAX measures to calculate placement percentages, average salary, and top packages dynamically.",
      "Designed an interactive multi-filter dashboard with departmental comparisons and recruiter insights."
    ],
    featuresDeveloped: [
      {
        title: "Placement Rate & KPI Cards",
        description:
          "Real-time summary cards displaying total offers, placement percentage, average salary, and maximum package offered."
      },
      {
        title: "Branch & Salary CTC Comparison",
        description:
          "Visual bar charts comparing hiring statistics and salary bands across different engineering departments."
      },
      {
        title: "Dynamic DAX Measures",
        description:
          "Calculates dynamic placement KPIs that adjust instantly when users filter by department, company, or package tier."
      },
      {
        title: "Interactive Slicers & Filters",
        description:
          "Allows placement officers and students to filter reports by company type, year, and package ranges."
      }
    ],
    github: "https://github.com/ShrutiKolpyakwar/Student-Placement-Analytics-Dashboard"
  },

  "personal-productivity-analytics": {
    id: "personal-productivity-analytics",
    title: "Personal Productivity Analytics Dashboard",
    subtitle: "Daily Performance, Focus Score, Screen Time & Mood Correlation Dashboard",
    category: "Data Analytics & Power BI",
    role: "Data Analyst",
    company: "Personal Project",
    overview:
      "Personal Productivity Analytics Dashboard is an interactive Power BI dashboard designed to analyze daily productivity patterns including focus score, tasks completed, screen time, and mood. The dashboard helps track daily habits and performance correlations using interactive charts and filters.",
    technologies: [
      "Power BI",
      "Microsoft Excel",
      "DAX Measures",
      "KPI Metrics",
      "Slicers & Filters",
      "Data Visualization"
    ],
    keyContributions: [
      "Structured and cleaned daily productivity logs in Excel tracking screen time, study hours, tasks, and mood.",
      "Modeled time-series performance data in Power BI to analyze relationships between screen time and focus levels.",
      "Created custom DAX measures for average focus score, task completion percentage, and productivity rating.",
      "Built dynamic KPI cards, mood distribution charts, and interactive slicers for date and mood filtering."
    ],
    featuresDeveloped: [
      {
        title: "Productivity KPI Cards",
        description:
          "Summary metrics displaying Average Focus Score, Total Tasks Completed, Daily Screen Time, and Overall Productivity Score."
      },
      {
        title: "Screen Time vs. Study Hours Comparison",
        description:
          "Visual charts highlighting the correlation between digital screen usage and daily study/focus hours."
      },
      {
        title: "Mood Impact & Trend Analysis",
        description:
          "Charts mapping how different mood states affect focus levels and task completion rates over time."
      },
      {
        title: "Interactive Slicers & Dynamic Filters",
        description:
          "Allows dynamic filtering by date ranges, quarters, months, and mood categories for detailed behavioral insights."
      }
    ],
    github: "https://github.com/ShrutiKolpyakwar/Personal-Productivity-Analytics-Dashboard-"
  }
};
