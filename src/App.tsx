import Hero from './components/Hero';
import Projects from './components/Projects';
import LanguageSwitcher from './components/LanguageSwitcher';
import { LanguageProvider } from './contexts/LanguageContext';

function App() {
  return (
    <LanguageProvider>
      <LanguageSwitcher />
      <Hero avatar="Nick.jpg" />
      <Projects />
    </LanguageProvider>
  );
}

export default App;
