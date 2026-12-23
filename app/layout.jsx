import { Geist, Geist_Mono } from "next/font/google";
import TopBar from "../components/topbar";
import Navbar from "../components/navbar";
import Footer from "../components/footer";
import ChatBot from "../components/chat_bot";
import HideOnAdmin from "../components/hide_on_admin";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "MAXIN - Insurance & Investments",
  description: "Life, Variable Life, Mutual Funds, Non-life Insurance, HMO, and Consulting Services.",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <HideOnAdmin>
          <div className="fixed top-0 w-full z-60">
            <TopBar />
            <Navbar />
          </div>
        </HideOnAdmin>

        {children}

        <HideOnAdmin>
          <Footer />
          <ChatBot />
        </HideOnAdmin>
      </body>
    </html>
  );
}