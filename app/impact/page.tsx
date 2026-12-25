import type { Metadata } from "next";
import { socialImage } from "../lib/social";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import ImpactHub from "../components/ImpactHub";

export const metadata: Metadata = {
  title: "Impact — Developer Programs, Ecosystems & Proof Points — Luke Kilpatrick",
  description: "Developer programs and adoption systems built across three decades. Real data, linked proof, no filler.",
  openGraph: {
    images: [socialImage],
    title: "Impact — Luke Kilpatrick",
    description: "Four types of developer programs. Real data, real links, real proof.",
    url: "https://lkilpatrick.com/impact",
  },
};

export default function ImpactPage() {
  return (
    <>
      <Navbar />
      <main id="main-content" tabIndex={-1} style={{ paddingTop: 64 }}>
        <ImpactHub />
      </main>
      <Footer />
    </>
  );
}
