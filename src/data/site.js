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
  Database,
  FileText,
  Fingerprint,
  Layers3,
  LayoutDashboard,
  LifeBuoy,
  LockKeyhole,
  Network,
  PackageCheck,
  Smartphone,
  Sparkles,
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
  { title: "People operations, reimagined", type: "Web Applications", industry: "People operations", tags: ["HRMS", "Workforce"], description: "A connected employee platform concept for attendance, leave, and people operations.", challenge: "Employee data and routine people workflows can become fragmented across tools.", solution: "A unified employee workspace concept connecting profiles, attendance, and leave.", impact: "Designed to improve visibility and reduce manual coordination; illustrative concept, not a measured client result.", icon: BriefcaseBusiness, color: "project-blue", video: "/videos/people-operations.mp4", videoAvailable: true },
  { title: "A clearer view of every invoice", type: "ERP Platforms", industry: "Finance & operations", tags: ["Billing", "ERP"], description: "A product concept for bringing invoice, payment, and billing workflows together.", challenge: "Invoice status and payment follow-up can be difficult to track across disconnected workflows.", solution: "A billing dashboard concept with a shared view of invoices and payment progress.", impact: "Designed for clearer billing visibility; illustrative concept, not a measured client result.", icon: FileText, color: "project-violet", video: "/videos/billing-platform.mp4", videoAvailable: true },
  { title: "Business data, made actionable", type: "Business Intelligence", industry: "Business intelligence", tags: ["Power BI", "Analytics"], description: "A dashboard concept showing how operational metrics can become easier to understand.", challenge: "Important operational indicators can be spread across reports and data sources.", solution: "A focused analytics experience concept for bringing KPIs into one readable view.", impact: "Designed to support faster review and discussion; illustrative concept, not a measured client result.", icon: BarChart3, color: "project-teal", video: "/videos/analytics-dashboard.mp4", videoAvailable: true },
  { title: "An assistant built around your work", type: "AI Solutions", industry: "Enterprise knowledge", tags: ["Generative AI", "OpenAI"], description: "A concept for a helpful AI assistant connected to company knowledge and everyday tasks.", challenge: "Teams spend time searching for answers across internal knowledge sources.", solution: "A human-guided AI assistant concept grounded in business content and workflows.", impact: "Designed to make knowledge easier to reach; illustrative concept, not a measured client result.", icon: Bot, color: "project-orange", video: "/videos/ai-assistant.mp4", videoAvailable: true },
  { title: "Operations in your pocket", type: "Mobile Applications", industry: "Field operations", tags: ["Flutter", "Mobile"], description: "A mobile experience concept for managers who need essential business updates on the go.", challenge: "Field and distributed teams need timely access to operational information.", solution: "A cross-platform mobile experience concept for key updates and everyday actions.", impact: "Designed for convenient mobile access; illustrative concept, not a measured client result.", icon: Smartphone, color: "project-pink", video: "/videos/mobile-app.mp4", videoAvailable: true },
  { title: "From repetitive tasks to smart flow", type: "Automation Systems", industry: "Business operations", tags: ["Workflow", "Integration"], description: "A workflow automation concept for reducing manual handoffs between business systems.", challenge: "Repeated data entry and handoffs can slow down routine business processes.", solution: "An integration-led workflow concept connecting steps across business tools.", impact: "Designed to reduce repetitive work; illustrative concept, not a measured client result.", icon: Workflow, color: "project-green", video: "/videos/workflow-automation.mp4", videoAvailable: true },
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
