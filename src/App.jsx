import { useState } from "react";
import { usePageRoute } from "./utils/navigation";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Home from "./components/Home";
import About from "./components/About";
import Services from "./components/Services";
import Portfolio from "./components/Portfolio";
import Contact from "./components/Contact";

export default function App() {
  const page = usePageRoute();
  const [lang, setLang] = useState("id");

  const pages = {
    home: <Home lang={lang} />,
    about: <About lang={lang} />,
    services: <Services lang={lang} />,
    portfolio: <Portfolio lang={lang} />,
    contact: <Contact lang={lang} />,
  };

  return (
    <>
      <Header lang={lang} setLang={setLang} />
      <main>{pages[page]}</main>
      <Footer lang={lang} />
    </>
  );
}
