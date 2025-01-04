import type { Metadata } from "next";
import { Poppins } from 'next/font/google';
import "./globals.css";

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-poppins',
});

export const metadata: Metadata = {
  title: 'Events Page',
  description: 'Browse our upcoming events',
};

const RootLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <html lang="en" className={poppins.variable}>
      <body className="font-poppins">
        <div className="min-h-screen bg-gradient-to-b from-sky-50 to-sky-300">
          {children}
        </div>
      </body>
    </html>
  )
}

export default RootLayout;
