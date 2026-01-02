import localFont from "next/font/local";
import "./styles/globals.css";
import { ScrollProgressBar } from "@/components";

// Inter (SIL Open Font License), bundled so builds don't depend on reaching Google Fonts.
const inter = localFont({
  src: "./fonts/inter-latin-var.woff2",
  weight: "100 900",
  display: "swap",
  variable: "--font-inter",
});

export const metadata = {
  title: "Price Scanner",
  description: "The Price Scanner tracks prices of various products and notifies users whenever prices decrease.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      {/* Browser extensions (e.g. Grammarly) add attributes to <body> before React loads */}
      <body className={`${inter.className} ${inter.variable} antialiased`} suppressHydrationWarning>
        <ScrollProgressBar />
        {children}
      </body>
    </html>
  );
}
