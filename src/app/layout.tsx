import type { Metadata } from "next";
import { Inter, Literata } from "next/font/google";
import "./globals.css";

const literata = Literata({
  variable: "--font-literata",
  subsets: ["latin", "cyrillic"],
  weight: ["400", "500"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin", "cyrillic"],
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  title: "AUREL — постільна білизна преміум-класу",
  description: "AUREL — постільна білизна з натуральних тканин: сатин, льон і перкаль. Тиха розкіш для щоденного сну.",
  openGraph: {
    title: "AUREL — постільна білизна преміум-класу",
    description: "Єгипетський сатин, праний льон і перкаль — тканини, що стають кращими з кожною ніччю.",
    locale: "uk_UA",
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="uk" className={`${literata.variable} ${inter.variable} antialiased`}>
      <body className="min-h-screen font-sans">{children}</body>
    </html>
  );
}
