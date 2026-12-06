import { Inter } from "next/font/google";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import Footer from "./components/footer";
import ScrollToTop from "./components/helper/scroll-to-top";
import Navbar from "./components/navbar";
import "./css/card.scss";
import "./css/globals.scss";
const inter = Inter({ subsets: ["latin"] });

const siteUrl = "https://lahirusenevirathne.com";
const description =
  "Lahiru (Liam) Senevirathne is a software engineer in Australia with 6 years of experience across Java and Spring Boot backends, data pipelines, React front ends and cloud deployments, with a strong focus on AI-assisted engineering.";

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: "Lahiru (Liam) Senevirathne | Software Engineer",
  description,
  openGraph: {
    title: "Lahiru (Liam) Senevirathne | Software Engineer",
    description,
    url: siteUrl,
    siteName: "Lahiru (Liam) Senevirathne",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className} suppressHydrationWarning>
        <ToastContainer />
        <main className="min-h-screen relative mx-auto px-6 sm:px-12 lg:max-w-[70rem] xl:max-w-[76rem] 2xl:max-w-[92rem] text-white">
          <Navbar />
          {children}
          <ScrollToTop />
        </main>
        <Footer />
      </body>
    </html>
  );
}
