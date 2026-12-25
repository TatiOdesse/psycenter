import { Route, Routes, BrowserRouter as Router, useNavigate } from 'react-router-dom';
import ScrollToTop from '@/components/ScrollToTop';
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
import WelcomePage from '@/pages/WelcomePage';

// Персональная страница-пожелание. Не вход на сайт, открывается только по адресу /welcome.
function Welcome() {
    const navigate = useNavigate();
    return <WelcomePage onEnter={() => navigate('/', { replace: true })} />;
}

function App() {
    return (
        <Router>
            <ScrollToTop />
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
                <Route path="/welcome" element={<Welcome />} />
                <Route path="*" element={<HomePage />} />
            </Routes>
        </Router>
    );
}

export default App;
