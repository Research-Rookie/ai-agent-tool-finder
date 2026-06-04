import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function slugify(str: string): string {
  return str.toLowerCase().replace(/\s+/g, "-").replace(/[^a-z0-9-]/g, "");
}

export function getCategoryIcon(category: string): string {
  const icons: Record<string, string> = {
    frameworks: "Code2",
    search: "Search",
    mcp: "Plug2",
    integrations: "Link2",
    workflows: "Workflow",
    "vector-databases": "Database",
    "browser-automation": "Globe",
    "code-execution": "Terminal",
    data: "HardDrive",
    observability: "Eye",
    auth: "Shield",
    infrastructure: "Server",
  };
  return icons[category] || "Box";
}

export function getPricingColor(pricing: string): string {
  const colors: Record<string, string> = {
    Free: "bg-green-100 text-green-700",
    Freemium: "bg-blue-100 text-blue-700",
    Paid: "bg-amber-100 text-amber-700",
    "Open Source": "bg-emerald-100 text-emerald-700",
    Enterprise: "bg-purple-100 text-purple-700",
  };
  return colors[pricing] || "bg-gray-100 text-gray-700";
}
