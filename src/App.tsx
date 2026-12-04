import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Stage from './components/Stage/Stage';
import Repertoire from './components/Repertoire';
import Events from './components/Events';
import Gallery from './components/Gallery';
import JoinForm from './components/JoinForm';
import Footer from './components/Footer';
import GlobalCurtains from './components/GlobalCurtains';
import OrnamentDivider from './components/OrnamentDivider';
import { useLanguage } from './i18n/useLanguage';

export default function App() {
  const i18n = useLanguage();
  const { t, lang, isRtl } = i18n;

  return (
    <div className="grain min-h-screen bg-stage text-cream">
      <GlobalCurtains />
      <Navbar i18n={i18n} />
      <main>
        <Hero t={t} isAr={isRtl} />
        <About t={t} />
        <Stage i18n={i18n} />
        <Repertoire t={t} isAr={isRtl} />
        <OrnamentDivider />
        <Events t={t} lang={lang} />
        <Gallery t={t} />
        <JoinForm t={t} />
      </main>
      <Footer t={t} />
    </div>
  );
}
