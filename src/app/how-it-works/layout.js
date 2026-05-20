import { FAQ_SCHEMA } from "@/lib/seo";

export const metadata = {
  title: "How ProjectShala Works — Buy, Sell & Build Final Year Projects",
  description:
    "Learn how to sell your final year project, buy a ready-made project, or request a custom build. Simple 3-step process for engineering, MBA, BCA & MCA students.",
  keywords: [
    "how to sell final year project",
    "how to buy final year project",
    "final year project help",
    "custom build final year project",
    "student project marketplace how it works",
  ],
  alternates: { canonical: "https://projectshala.in/how-it-works" },
  openGraph: {
    title: "How ProjectShala Works | Buy, Sell & Build Final Year Projects",
    description: "3 simple flows: sell your project, buy a ready-made one, or request a custom build.",
    type: "website",
    url: "https://projectshala.in/how-it-works",
    siteName: "ProjectShala",
  },
};

export default function HowItWorksLayout({ children }) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(FAQ_SCHEMA) }}
      />
      {children}
    </>
  );
}
