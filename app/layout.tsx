import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const sans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Avdhut Kshirsagar | Software Engineer",
  description:
    "Portfolio and resume for Avdhut Kshirsagar, a full-stack software engineer specializing in Python, Java, FastAPI, and modern web technologies.",
  metadataBase: new URL("https://agentic-635ca97c.vercel.app"),
  alternates: {
    canonical: "https://agentic-635ca97c.vercel.app",
  },
  openGraph: {
    title: "Avdhut Kshirsagar | Software Engineer",
    description:
      "Explore the projects, skills, and experience of Avdhut Kshirsagar, a full-stack engineer passionate about building reliable, secure platforms.",
    url: "https://agentic-635ca97c.vercel.app",
    siteName: "Avdhut Kshirsagar",
    locale: "en_IN",
    type: "profile",
    images: [
      {
        url: "https://dummyimage.com/1200x630/0f172a/38bdf8.png&text=Avdhut+Kshirsagar",
        width: 1200,
        height: 630,
        alt: "Avdhut Kshirsagar Portfolio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Avdhut Kshirsagar | Software Engineer",
    description:
      "Discover Avdhut Kshirsagar's portfolio, projects, and technical skills across Python, Java, FastAPI, and modern web stacks.",
    images: ["https://dummyimage.com/1200x630/0f172a/38bdf8.png&text=Avdhut+Kshirsagar"],
  },
  keywords: [
    "Avdhut Kshirsagar",
    "Software Engineer",
    "Full Stack Developer",
    "FastAPI",
    "Flask",
    "React",
    "Python",
    "Java",
    "Resume",
    "Portfolio",
  ],
  authors: [{ name: "Avdhut Kshirsagar" }],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={sans.className}>{children}</body>
    </html>
  );
}
