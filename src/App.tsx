import { Navigate, Route, Routes } from 'react-router-dom';
import { Footer } from './components/common/Footer';
import { Header } from './components/common/Header';
import { IconSprite } from './components/common/IconSprite';
import { HomePage } from './pages/HomePage';
import { WalkDetailPage } from './pages/WalkDetailPage';
import { WalkListPage } from './pages/WalkListPage';

export function App() {
  return (
    <>
      <IconSprite />
      <a className="skip-link" href="#main">본문 바로가기</a>
      <Header />
      <main id="main">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/walks" element={<WalkListPage />} />
          <Route path="/walks/:id" element={<WalkDetailPage />} />
          {/* 오픈 이슈 O-2: 정의되지 않은 경로는 우선 홈으로 보낸다. */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      <Footer />
    </>
  );
}
