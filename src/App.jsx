import { useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import Header from './components/Header.jsx';
import Footer from './components/Footer.jsx';
import WhatsAppFab from './components/WhatsAppFab.jsx';
import Home from './pages/Home.jsx';
import ProblemPage from './pages/ProblemPage.jsx';
import WhatWeBuildPage from './pages/WhatWeBuildPage.jsx';
import PrototypesPage from './pages/PrototypesPage.jsx';
import AudiencePage from './pages/AudiencePage.jsx';
import BookDemoPage from './pages/BookDemoPage.jsx';
import NotFound from './pages/NotFound.jsx';

// Scroll to the top on page change (keeps #anchors working).
function ScrollManager() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      document.getElementById(hash.slice(1))?.scrollIntoView();
    } else {
      window.scrollTo(0, 0);
    }
  }, [pathname, hash]);
  return null;
}

export default function App() {
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <ScrollManager />
      <Header />
      <main id="main">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/the-problem" element={<ProblemPage />} />
          <Route path="/what-we-build" element={<WhatWeBuildPage />} />
          <Route path="/prototypes" element={<PrototypesPage />} />
          <Route path="/universities-and-industry" element={<AudiencePage />} />
          <Route path="/book-demo" element={<BookDemoPage />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
      <WhatsAppFab />
    </>
  );
}
