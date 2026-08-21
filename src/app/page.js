import { Hind, Poppins } from "next/font/google";
import Navbar from "./frontend/component/global/NavBar";
import Footer from "./frontend/component/global/Footer";
import NewHomePage from "./frontend/component/home/NewHomePage";
import "./globals.css";
import "./frontend/component/home/new-home.css";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--sp-font-head",
});

const hind = Hind({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--sp-font-body",
});

export default function Home() {
  return (
    <div className={`bg-white ${poppins.variable} ${hind.variable}`}>
      <Navbar />
      <NewHomePage />
      <Footer />
    </div>
  );
}
