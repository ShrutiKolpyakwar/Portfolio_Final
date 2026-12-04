import type { Project } from '../types';

export const projectsData: Project[] = [
  // --- Row 1: Core Development & Integrations ---
  {
    id: "teesha-diamond",
    title: "Teesha Diamond Preneur",
    context: "A web platform to manage partner onboarding, product catalogues, and custom jewellery orders.",
    contribution: "Built admin and partner dashboards with KYC verification and a custom ordering interface.",
    implementation: "Developed partner onboarding and KYC approval flows, product catalogue management, and custom-order options.",
    tags: ["Frontend", "Backend", "Dashboard", "Workflows", "REST APIs"],
    outcome: "Simplified partner onboarding and made product catalogue management easy.",
    category: "Full-Stack"
  },
  {
    id: "izzki-crm",
    title: "IZZKI Multi-Tenant CRM",
    context: "A multi-tenant business CRM to manage leads, deals, orders, vendors, and tenant logins.",
    contribution: "Built multi-tenant workspaces, module toggles via API endpoints, and lead-to-deal conversion.",
    implementation: "Created tenant-specific logins, on-demand module activation, automated lead-to-deal pipeline, and estimate-to-order flow.",
    tags: ["Multi-Tenant", "CRM", "Module Toggling", "Deals Pipeline", "Lead to Order", "REST APIs"],
    outcome: "Delivered a flexible multi-tenant platform with customizable modules for different businesses.",
    category: "Full-Stack"
  },
  {
    id: "teesha-crm-microservices",
    title: "Teesha Microservices",
    context: "A retail jewellery CRM for managing customer leads, price estimates, and Kanban order fulfillment.",
    contribution: "Built lead tracking, gold/diamond price estimates, Kanban order tracking, and WhatsApp updates.",
    implementation: "Developed lead-to-customer conversion, dynamic price calculation, and Kanban order lifecycle tracking.",
    tags: ["Microservices", "CRM", "Leads Creation", "Order Management", "REST APIs", "Full-Stack"],
    outcome: "Streamlined sales, customer estimates, and order tracking into a single dashboard.",
    category: "Full-Stack"
  },

  // --- Row 2: Personal Projects & Data Analytics (Placement Analytics, Productivity Dashboard) ---
  {
    id: "placement-analytics",
    title: "Student Placement Analytics Dashboard",
    context: "An institutional placement analytics platform to evaluate student hiring trends and salary metrics.",
    contribution: "Built a Power BI dashboard to analyze placement rate, average package, and highest package using DAX.",
    implementation: "Extracted and cleaned placement data in Excel, modeled datasets in Power BI, and authored DAX measures for dynamic salary and placement KPI metrics.",
    tags: ["Power BI", "DAX", "Excel", "Data Analytics"],
    outcome: "Provided actionable visual insights on placement statistics, salary distributions, and hiring trends.",
    category: "Data Analytics",
    github: "https://github.com/ShrutiKolpyakwar/Student-Placement-Analytics-Dashboard"
  },
  {
    id: "personal-productivity-analytics",
    title: "Personal Productivity Analytics Dashboard",
    context: "An interactive Power BI dashboard designed to analyze daily productivity patterns such as focus score, tasks completed, screen time, and mood.",
    contribution: "Modeled daily metrics in Excel and built dynamic KPI cards, trend charts, and interactive slicers in Power BI.",
    implementation: "Processed productivity logs in Excel, created DAX measures for focus and study vs screen time ratios, and built multi-filter visual dashboards.",
    tags: ["Power BI", "Excel", "DAX", "KPI Metrics", "Data Analytics"],
    outcome: "Delivered actionable behavioral and productivity insights across daily focus levels and screen time patterns.",
    category: "Data Analytics",
    github: "https://github.com/ShrutiKolpyakwar/Personal-Productivity-Analytics-Dashboard-"
  },

  // --- Row 3: End section dedicated to Figma UI/UX Designs ---
  {
    id: "luxeaura-jewellery-ui",
    title: "LuxeAura – Luxury Jewellery E-Commerce UI/UX",
    context: "A high-end luxury jewellery e-commerce platform designed for premium aesthetic and seamless shopping experience.",
    contribution: "Designed full e-commerce design system, landing hero, product showcase cards, product detail pages, and checkout flows.",
    implementation: "Crafted in Figma with structured typography, elegant luxury color palette, reusable components, and responsive grid layouts.",
    tags: ["Figma", "UI/UX", "E-Commerce", "Web Design", "Design System"],
    outcome: "Created an immersive, high-conversion visual design tailored for luxury lifestyle and retail.",
    image: "/images/projects/Frame 82.png",
    category: "UI/UX Design"
  },
  {
    id: "explore-world-travel-app",
    title: "Explore The World – Travel & Tourism Mobile App UI/UX",
    context: "A mobile travel companion application designed for destination discovery, hotel booking, and nearby attraction recommendations.",
    contribution: "Designed mobile user flows, location cards, search interactions, map overview, and hotel reservation interface.",
    implementation: "Designed in Figma with modern mobile interaction principles, clean card components, active tab navigation, and responsive mobile frames.",
    tags: ["Figma", "UI/UX", "Mobile App", "Wireframing", "Travel UI"],
    outcome: "Delivered a clean, intuitive, and visually engaging mobile travel exploration experience.",
    image: "/images/projects/Frame 62.png",
    category: "UI/UX Design"
  },
  {
    id: "learn-build-grow-ui",
    title: "Learn Smarter – Learning & Career Growth Platform UI/UX",
    context: "An interactive learning platform UI designed to help users learn skills, track progress, follow career roadmaps, and manage projects.",
    contribution: "Designed 4–5 connected screens including the landing dashboard preview, progress overview, skills, key features, roadmap, login, and sign-up flows with interactive Figma prototype animations.",
    implementation: "Built in Figma using component prototyping, smart animate transitions, modern gradients, and clean multi-screen navigation.",
    tags: ["Figma", "UI/UX", "Prototyping", "Animation", "Landing Page"],
    outcome: "Delivered an engaging, animated multi-screen learning and career-path prototype in Figma.",
    image: "/images/projects/landing_page_1.png",
    images: [
      "/images/projects/landing_page_1.png",
      "/images/projects/key_feature.png",
      "/images/projects/sign_login.png"
    ],
    category: "UI/UX Design"
  }
];
