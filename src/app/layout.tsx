import type { Metadata } from "next";
import { Geist, Noto_Serif_Display } from "next/font/google";
import { CartProvider } from "@/lib/cart";
import "./globals.css";

const notoDisplay = Noto_Serif_Display({
  variable: "--font-noto-display",
  subsets: ["latin", "cyrillic"],
  weight: ["300", "400"],
});

const geist = Geist({
  variable: "--font-geist",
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
    <html lang="uk" className={`${notoDisplay.variable} ${geist.variable} antialiased`}>
      <body className="min-h-screen font-sans">
        <CartProvider>{children}</CartProvider>
      </body>
    </html>
  );
}
