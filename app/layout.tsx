import type { Metadata, Viewport } from "next";
import { Analytics } from "@vercel/analytics/next";
import { Geist, Geist_Mono } from "next/font/google";
import { MotionProvider } from "@/src/presentation/components/ui/MotionProvider";
import { PageBackground } from "@/src/presentation/components/ui/PageBackground";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const viewport: Viewport = {
  themeColor: "#0a0a0a",
  colorScheme: "dark",
  viewportFit: "cover",
};

export const metadata: Metadata = {
  title: "Danilo Chagas | Senior Software Engineer",
  description: "Portfolio de Danilo Chagas, Senior Software Engineer especialista em Mobile e Full Stack (React Native, Expo, TypeScript, Node.js, NestJS, AWS e GCP).",
  openGraph: {
    title: "Danilo Chagas | Senior Software Engineer",
    description: "Senior Software Engineer | Mobile & Full Stack | React Native | Expo | TypeScript | Node.js | NestJS | AWS & GCP.",
    type: "website",
    locale: "pt_BR",
  },
  other: {
    "text-scale": "scale",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt-BR"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <PageBackground />
        <MotionProvider>{children}</MotionProvider>
        <Analytics />
      </body>
    </html>
  );
}
