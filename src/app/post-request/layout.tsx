import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Post a Request — FindMeThis",
  description: "Describe the item you need. Set your reward. Local hunters will physically search and find it for you.",
};

export default function PostRequestLayout({ children }: { children: React.ReactNode }) {
  return children;
}
