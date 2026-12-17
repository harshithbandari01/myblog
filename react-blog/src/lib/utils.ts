import { type ClassValue, clsx } from "clsx";

export function cn(...inputs: ClassValue[]) {
  return clsx(inputs);
}

const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

/** Prefix root-relative asset paths with the configured GitHub Pages basePath. */
export function withBasePath(assetPath: string): string {
  if (assetPath.startsWith("/") && !assetPath.startsWith("//")) {
    return `${BASE_PATH}${assetPath}`;
  }
  return assetPath;
}

export const PROFILE_IMAGE_SRC = withBasePath("/images/profile-eagle.jpg");
export const WATERMARK_IMAGE_SRC = withBasePath("/images/eagle-watermark.png");

export function formatDate(dateStr: string): string {
  if (!dateStr) return "";
  const date = new Date(dateStr);
  return date.toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export function formatCardDate(dateStr: string): string {
  if (!dateStr) return "";
  const date = new Date(dateStr);
  const day = String(date.getDate()).padStart(2, "0");
  const month = date.toLocaleDateString("en-US", { month: "short" }).toUpperCase();
  const year = date.getFullYear();
  return `${day} ${month} ${year}`;
}

export function slugify(str: string): string {
  return str
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

// Consistent professional earthy accent
export function getCategoryColor(_category?: string): string {
  return "#8b4513";
}

export const NAV_ITEMS = [
  { label: "Home", href: "/" },
  { label: "Blog", href: "/blog" },
  { label: "Categories", href: "/categories" },
  { label: "Tags", href: "/tags" },
  { label: "About", href: "/about" },
];

export const CATEGORY_TREE = {
  SOC: {
    color: "#8b4513",
    description: "Security Operations Center learning path and investigations",
    subcategories: ["Log Analysis", "SIEM", "DFIR", "Threat Hunting"],
  },
  PicoCTF: {
    color: "#8b4513",
    description: "PicoCTF challenge solutions and vulnerability writeups",
    subcategories: ["Cryptography", "Web Exploitation"],
  },
  "CTF Tips & Tricks": {
    color: "#8b4513",
    description: "General CTF methodologies and tactical challenge approaches",
    subcategories: [],
  },
  Projects: {
    color: "#8b4513",
    description: "Practical security lab experiments and technical projects",
    subcategories: ["Lab Environment Setup", "Network Monitoring"],
  },
};
