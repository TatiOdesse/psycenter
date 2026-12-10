import { Route, Routes, BrowserRouter as Router } from 'react-router-dom';
import ScrollToTop from '@/components/ScrollToTop';
import TemporaryWelcomeGate from '@/components/TemporaryWelcomeGate';
import SiteTopBar from '@/components/SiteTopBar';
import HomePage from '@/pages/HomePage';
import MentalPanaceaPage from '@/pages/MentalPanaceaPage';
import PraktykumPage from '@/pages/PraktykumPage';
import TransyPage from '@/pages/TransyPage';
import AboutPage from '@/pages/AboutPage';
import OfertaPage from '@/pages/OfertaPage';
import PrivacyPage from '@/pages/PrivacyPage';
import ArticleWhoPage from '@/pages/ArticleWhoPage';
import ArticleLovePage from '@/pages/ArticleLovePage';
import ArticleChangePage from '@/pages/ArticleChangePage';

function App() {
    return (
        <Router>
          <TemporaryWelcomeGate>
            <ScrollToTop />
            <SiteTopBar />
            <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/mental-panacea" element={<MentalPanaceaPage />} />
                <Route path="/praktykum" element={<PraktykumPage />} />
                <Route path="/transy" element={<TransyPage />} />
                <Route path="/about" element={<AboutPage />} />
                <Route path="/oferta" element={<OfertaPage />} />
                <Route path="/privacy" element={<PrivacyPage />} />
                <Route path="/lyubov" element={<ArticleLovePage />} />
                <Route path="/hto-ty" element={<ArticleWhoPage />} />
                <Route path="/berezhno" element={<ArticleChangePage />} />
                <Route path="*" element={<HomePage />} />
            </Routes>
          </TemporaryWelcomeGate>
        </Router>
    );
}

export default App;
