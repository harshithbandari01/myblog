import { getAllPosts, getAllCategories } from "@/lib/posts";
import HomeClient from "@/components/HomeClient";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Harshith Bandari | Cybersecurity & Technical Blog",
  description:
    "Technical articles, cybersecurity explorations, network security, SOC concepts, web application security, CTF writeups, and practical experiments by Harshith Bandari.",
  alternates: {
    canonical: "https://harshithbandari01.github.io/myblog/",
  },
};

export default function HomePage() {
  const posts = getAllPosts();
  const recentPosts = posts.slice(0, 6);
  const categories = getAllCategories();
  return (
    <HomeClient
      recentPosts={recentPosts}
      categories={categories}
      allPosts={posts}
    />
  );
}
