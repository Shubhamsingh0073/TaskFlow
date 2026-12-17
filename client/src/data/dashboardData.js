export const initialProjects = [
  { id: 1, name: "Website Redesign", description: "Marketing site overhaul and interactive pricing calculator.", status: "In Progress", progress: 72, completed: 18, total: 25, dueDate: "Dec 22", icon: "layout" },
  { id: 2, name: "Mobile Application", description: "iOS & Android offline-first sync engine and push alerts.", status: "In Progress", progress: 58, completed: 14, total: 24, dueDate: "Jan 14", icon: "smartphone" },
  { id: 3, name: "Marketing Campaign", description: "Q1 product launch assets, email drips, and partner webinars.", status: "On Track", progress: 85, completed: 17, total: 20, dueDate: "Dec 19", icon: "megaphone" },
  { id: 4, name: "API Development", description: "GraphQL gateway, rate limiting, and service integrations.", status: "In Progress", progress: 36, completed: 9, total: 25, dueDate: "Jan 28", icon: "server" },
];

export const initialTasks = [
  { id: 1, title: "Homepage Hero Specs", project: "Website Redesign", priority: "High", status: "In Progress", dueDate: "Dec 18, 2026", assignee: "Maya Lin", avatar: "https://i.pravatar.cc/100?img=47" },
  { id: 2, title: "Rate Limiter API", project: "API Development", priority: "High", status: "To Do", dueDate: "Dec 19, 2026", assignee: "Liam Patel", avatar: "https://i.pravatar.cc/100?img=11" },
  { id: 3, title: "Launch email sequence", project: "Marketing Campaign", priority: "Medium", status: "In Progress", dueDate: "Dec 20, 2026", assignee: "Sofia Rossi", avatar: "https://i.pravatar.cc/100?img=44" },
  { id: 4, title: "Mobile navigation audit", project: "Mobile Application", priority: "Low", status: "Done", dueDate: "Dec 15, 2026", assignee: "Sofia Rossi", avatar: "https://i.pravatar.cc/100?img=44" },
  { id: 5, title: "GraphQL schema review", project: "API Development", priority: "Medium", status: "To Do", dueDate: "Dec 23, 2026", assignee: "Alex Morgan", avatar: "https://i.pravatar.cc/100?img=12" },
];

export const activities = [
  { id: 1, name: "Maya Lin", action: "moved", target: "Homepage Hero Specs", time: "12m ago", project: "Website Redesign", avatar: "https://i.pravatar.cc/100?img=47" },
  { id: 2, name: "Liam Patel", action: "commented on", target: "GraphQL Gateway v3", time: "45m ago", project: "API Development", avatar: "https://i.pravatar.cc/100?img=11" },
  { id: 3, name: "Sofia Rossi", action: "uploaded 6 launch banners to", target: "Campaign Assets", time: "2h ago", project: "Marketing Campaign", avatar: "https://i.pravatar.cc/100?img=44" },
  { id: 4, name: "Alex Morgan", action: "created project", target: "Mobile Application", time: "Yesterday", project: "Workspace", avatar: "https://i.pravatar.cc/100?img=12" },
];
