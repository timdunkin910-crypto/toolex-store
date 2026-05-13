import Header from "./components/Header";
import Hero from "./components/Hero";
import WatchGrid from "./components/WatchGrid";
import Craftsmanship from "./components/Craftsmanship";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <WatchGrid />
        <Craftsmanship />
      </main>
      <Footer />
    </>
  );
}
