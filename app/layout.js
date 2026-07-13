import localFont from "next/font/local";
import "./globals.css";
import Navbar from "@/app/components/Navbar"


const geistSans = localFont({
  src: "./fonts/GeistVF.woff",
  variable: "--font-geist-sans",
  weight: "100 900",
});
const geistMono = localFont({
  src: "./fonts/GeistMonoVF.woff",
  variable: "--font-geist-mono",
  weight: "100 900",
});

export const metadata = {
  title: "Our First Next JS Application  ",
  description: "Welcome to our first Next.js application! This is a simple project to demonstrate the capabilities of Next.js and how to set up a basic application structure.",
  icon:"/"
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <Navbar  color="blue"/>

        {children}
        
      </body>
    </html>
  );
}
