import {
  Activity,
  AppWindow,
  ArrowUpRight,
  BarChart3,
  Blocks,
  Bot,
  BriefcaseBusiness,
  CalendarDays,
  Cloud,
  Code2,
  Compass,
  Database,
  FileText,
  Fingerprint,
  HeartPulse,
  Layers3,
  LayoutDashboard,
  LifeBuoy,
  LockKeyhole,
  Network,
  PackageCheck,
  Smartphone,
  Sparkles,
  Shirt,
  Utensils,
  Workflow,
} from "lucide-react";

export const services = [
  { icon: Code2, title: "Custom software development", text: "Purpose-built web, desktop, and enterprise applications shaped around how your business works.", number: "01" },
  { icon: Bot, title: "AI solutions & agents", text: "Useful AI assistants, generative applications, intelligent documents, and secure integrations.", number: "02" },
  { icon: BriefcaseBusiness, title: "Employee management", text: "Connected HRMS, payroll, attendance, leave, and workforce management systems.", number: "03" },
  { icon: Layers3, title: "Billing & ERP solutions", text: "Bring billing, invoicing, inventory, and core operations into one clear picture.", number: "04" },
  { icon: Activity, title: "CRM systems", text: "Give sales and service teams a more complete view of every customer relationship.", number: "05" },
  { icon: Smartphone, title: "Mobile app development", text: "Reliable Flutter, Android, and iOS experiences made for people on the move.", number: "06" },
  { icon: BarChart3, title: "Power BI & analytics", text: "Dashboards, KPI reporting, and decision-ready business intelligence.", number: "07" },
  { icon: Workflow, title: "Business automation", text: "Connect tools and streamline repetitive work with thoughtful process automation.", number: "08" },
];

export const products = [
  { icon: BriefcaseBusiness, title: "Employee management", description: "Give people operations a connected home for the employee journey.", features: ["Less admin overhead", "Clear team visibility"], useCase: "Growing teams", color: "lavender", image: "/images/products/employee-management.webp" },
  { icon: FileText, title: "Billing software", description: "Make quotes, invoices, and payment follow-up part of one clear workflow.", features: ["Fewer manual handoffs", "Invoice status at a glance"], useCase: "Service businesses", color: "mint", image: "/images/products/billing-software.webp" },
  { icon: Activity, title: "Payroll management", description: "Connect payroll workflows with attendance, leave, and employee records.", features: ["Consistent records", "Simpler pay cycles"], useCase: "People & finance teams", color: "sky", image: "/images/products/payroll-management.webp" },
  { icon: Blocks, title: "ERP systems", description: "Bring essential business operations and data into a joined-up platform.", features: ["Connected operations", "Shared business data"], useCase: "Multi-team operations", color: "lemon", image: "/images/products/erp-systems.webp" },
  { icon: Activity, title: "CRM platforms", description: "Give sales and service teams a more complete view of every relationship.", features: ["Clearer customer context", "Organized follow-ups"], useCase: "Sales & service teams", color: "sky", image: "/images/products/crm-platforms.webp" },
  { icon: PackageCheck, title: "Inventory software", description: "Track stock, suppliers, and movement with reliable operational data.", features: ["Stock visibility", "Traceable movement"], useCase: "Inventory-led businesses", color: "peach", image: "/images/products/inventory-software.webp" },
  { icon: Smartphone, title: "Mobile applications", description: "Put essential services and business tools in the hands of your users.", features: ["On-the-go access", "Consistent experience"], useCase: "Customer & field teams", color: "rose", image: "/images/products/mobile-applications.webp" },
  { icon: Bot, title: "AI assistants", description: "Make company knowledge and everyday processes easier to work with.", features: ["Faster knowledge access", "Human-guided workflows"], useCase: "Knowledge-heavy teams", color: "rose", image: "/images/products/ai-assistants.webp" },
  { icon: LayoutDashboard, title: "Analytics dashboards", description: "Turn complex business data into clear, actionable views for your teams.", features: ["Decision-ready metrics", "Shared performance view"], useCase: "Leadership & operations", color: "mint", image: "/images/products/analytics-dashboards.webp" },
  { icon: AppWindow, title: "Business portals", description: "Build secure self-service experiences for customers, vendors, and teams.", features: ["Fewer support requests", "Convenient self-service"], useCase: "Customer & vendor networks", color: "lavender", image: "/images/products/business-portals.webp" },
  { icon: Database, title: "SaaS platforms", description: "Turn a promising product idea into a scalable, subscription-ready service.", features: ["Flexible product foundation", "Built to evolve"], useCase: "Product startups", color: "sky", image: "/images/products/saas-platforms.webp" },
  { icon: CalendarDays, title: "Attendance & leave", description: "Make schedules, time tracking, and leave requests easier to coordinate.", features: ["Clear attendance records", "Simpler leave approvals"], useCase: "People & operations teams", color: "peach", image: "/images/products/attendance-leave.webp" },
];

export const projects = [
  { title: "MediNest Services", type: "Healthcare", industry: "Healthcare", tags: ["Appointments", "Patient care", "Dashboards"], description: "A polished digital care experience for discovering doctors, booking appointments, exploring health services, and managing a patient journey.", challenge: "Patients need a clear, connected way to find care and understand what to do next.", solution: "A responsive healthcare platform with doctor discovery, appointment booking, care resources, health tools, and patient and admin dashboards.", impact: "An interactive portfolio demo using illustrative content; no real appointments, medical services, or patient records are connected.", icon: HeartPulse, color: "project-teal", previewImage: "/demos/medinest/images/hero-clinic.jpg", demoUrl: "/demos/medinest/index.html" },
  { title: "Nestpulse Fitness", type: "Fitness & Wellness", industry: "Fitness", tags: ["Memberships", "Class booking", "Fitness tools"], description: "A premium fitness experience for exploring memberships, programs, classes, trainers, and personalized fitness tools.", challenge: "Members need one clear place to discover training options, book classes, and follow their progress.", solution: "A responsive gym platform with simulated enrolment, class discovery and booking, member and admin dashboards, and fitness calculators.", impact: "An interactive frontend demo with fictional business and member data; payments and bookings are not real.", icon: Activity, color: "project-green", previewImage: "/demos/fitness-management/images/hero.jpg", demoUrl: "/demos/fitness-management/index.html" },
  { title: "Mountain View Homestay", type: "Travel & Hospitality", industry: "Hospitality · West Sikkim", tags: ["Room discovery", "Booking flow", "Experiences"], description: "A refined Himalayan homestay experience for discovering rooms, planning a visit, and exploring local experiences.", challenge: "Guests need an inviting, straightforward way to compare stays and plan a mountain getaway.", solution: "A responsive booking demo with room search and filters, room details, date-based availability, guest booking flow, experiences, and gallery.", impact: "An interactive frontend demo with illustrative property data; availability is local and no real reservation is created.", icon: Compass, color: "project-blue", previewImage: "/demos/homestay-website/images/photo-1506905925346-21bda4d32df4.jpg", demoUrl: "/demos/homestay-website/index.html" },
  { title: "Rumi's Kitchen", type: "Food & Dining", industry: "Food & hospitality", tags: ["Menu discovery", "Ordering flow", "Cart preview"], description: "A warm restaurant experience for discovering a broad menu, customising dishes, and previewing an order from any device.", challenge: "Guests want an inviting, straightforward way to browse dishes and understand the ordering journey.", solution: "A responsive restaurant demo with dish categories, search and filters, item details, a cart, and reservation previews.", impact: "A fictional frontend demo; orders, reservations, and payments are not connected to a live restaurant.", icon: Utensils, color: "project-orange", previewImage: "/demos/online-food-delivery/dishes/pexels-3184183.jpg", demoUrl: "/demos/online-food-delivery/index.html" },
  { title: "Streetwear Fashion Clothing", type: "Fashion & Retail", industry: "Fashion retail", tags: ["Product catalog", "Collections", "Wishlist & cart"], description: "A modern streetwear storefront for exploring curated collections, product details, filters, and a responsive shopping experience.", challenge: "Shoppers need a distinctive, easy-to-navigate way to discover products and compare styles.", solution: "A responsive clothing demo with search, category and product pages, wishlist, and a sample cart.", impact: "A fictional storefront demo; checkout and payments are not connected to a live shop.", icon: Shirt, color: "project-violet", previewImage: "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&w=1400&q=85", demoUrl: "/demos/online-clothing/index.html" },
  { title: "Jimmy's Salon & Spa", type: "Beauty & Wellness", industry: "Salon & spa", tags: ["Service discovery", "Appointment flow", "Gallery"], description: "A refined salon and spa experience for exploring hair, beauty, wellness, and grooming services and planning an appointment.", challenge: "Guests need a calm, convenient way to compare services, meet experts, and plan a visit.", solution: "A responsive salon demo with service filters, expert profiles, packages, gallery browsing, and a multi-step booking preview.", impact: "A fictional frontend demo; appointment details stay in the browser and no real booking or payment is created.", icon: Sparkles, color: "project-pink", previewImage: "/demos/spa-salon/images/photo-1600948836101-f9ffda59d250.jpg", demoUrl: "/demos/spa-salon/index.html" },
];

export const reasons = [
  { icon: Fingerprint, title: "Business-first approach", description: "We begin with your people, processes, and goals—not a one-size-fits-all template." },
  { icon: Sparkles, title: "AI-driven solutions", description: "We apply AI where it can make work simpler, decisions smarter, and outcomes better." },
  { icon: Layers3, title: "Scalable architecture", description: "Thoughtful foundations help your product adapt as your needs evolve." },
  { icon: LockKeyhole, title: "Enterprise security", description: "Access, data, and system boundaries are considered from the start of delivery." },
  { icon: Code2, title: "Modern technology stack", description: "We choose proven tools that suit your product, team, and long-term roadmap." },
  { icon: LifeBuoy, title: "Long-term support", description: "From the first discovery call through launch and ongoing improvements, we stay close to the work." },
];

export const technologies = ["React", "Flutter", "Node.js", "Java", "Python", "Power BI", "Azure", "AWS", "Docker", "SQL Server", "PostgreSQL", "OpenAI APIs", "Machine learning"];

export const processSteps = [
  { title: "Discover", description: "We align on your business goals, users, workflows, and what success should look like." },
  { title: "Design", description: "We shape the product experience and technical plan before moving into delivery." },
  { title: "Develop", description: "We build in focused iterations, sharing progress and validating the details together." },
  { title: "Deploy", description: "We prepare your solution for launch, with a considered release and handover." },
  { title: "Support", description: "We help you maintain, improve, and grow your digital product over time." },
];

export const projectTypes = ["Custom software", "Mobile app", "AI & automation", "HRMS / employee system", "Billing / ERP / CRM", "Data & analytics", "Cloud & integration", "Other"];
