import localFont from "next/font/local";
import "./globals.css";
import Navbar from "@/components/Navbar";

 

export const metadata = {
  title: "WeebSite",
  description: "Website Wibu Boss"
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className="bg-mine-dark"
      >
        <Navbar />
        {children}
      </body>
    </html>
  );
}
