import type { Metadata } from "next";
import { Montserrat } from "next/font/google";
import "@/styles/globals.css";

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-montserrat",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Amaka Anikwe | Front-End Developer",
  description:
    "Amaka Anikwe is a front-end developer building thoughtful, responsive web experiences.",
  openGraph: {
    title: "Amaka Anikwe | Front-End Developer",
    description:
      "Explore selected projects, skills, and ways to get in touch with Amaka Anikwe.",
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={montserrat.variable}>
      <body>
        <a className="skip-link" href="#main-content">
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
