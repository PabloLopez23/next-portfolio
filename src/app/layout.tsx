import type { Metadata } from "next";
import { profile } from "./data";
import "./globals.css";

const title = `${profile.name} | ${profile.title} | ${profile.subtitle}`;
const description =
  "Portfolio de Pablo López, Data Labeling Specialist en Outlier y Full Stack AI Engineer en Corrientes, Argentina. Experiencia en evaluación de IA, desarrollo web y automatización.";

export const metadata: Metadata = {
  metadataBase: new URL("https://pablo-lopez-next-portfolio.vercel.app"),
  title,
  description,
  keywords: [
    profile.name,
    "Data Labeling Specialist",
    "Full Stack AI Engineer",
    "Evaluación de IA",
    "Full Stack Developer",
    "Frontend Developer",
    "Backend Developer",
    "React",
    "Next.js",
    "Node.js",
    "TypeScript",
    "Automatización",
    "Inteligencia Artificial",
  ],
  authors: [{ name: profile.name }],
  openGraph: {
    title,
    description,
    url: "https://pablo-lopez-next-portfolio.vercel.app",
    siteName: `Portfolio de ${profile.name}`,
    images: [{ url: "/mifoto.avif", width: 420, height: 420 }],
    locale: "es_AR",
    type: "website",
  },
  icons: {
    icon: "/favicon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className="h-full">
      <body className="min-h-full">{children}</body>
    </html>
  );
}
