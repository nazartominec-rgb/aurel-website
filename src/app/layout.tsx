import type { Metadata } from "next";
import { Cormorant, Montserrat } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant({
  variable: "--font-cormorant",
  subsets: ["latin", "cyrillic"],
  weight: ["400", "500", "600"],
});

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin", "cyrillic"],
  weight: ["300", "400", "500"],
});

export const metadata: Metadata = {
  title: "AUREL — постільна білизна преміум-класу",
  description: "AUREL — постільна білизна з натуральних тканин: сатин, льон і перкаль. Тиха розкіш для щоденного сну.",
  openGraph: {
    title: "AUREL — постільна білизна преміум-класу",
    description: "Постільна білизна з натуральних тканин. Створена, щоб служити роками.",
    locale: "uk_UA",
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="uk" className={`${cormorant.variable} ${montserrat.variable} antialiased`}>
      <body className="min-h-screen font-sans">{children}</body>
    </html>
  );
}
