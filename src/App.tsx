import { Routes, Route, Navigate } from 'react-router-dom'
import Layout from './layout'
import HomePage from './app/page'
import ProfilePage from './app/profile/page'
import AchievementsPage from './app/achievements/page'
import AcademicsPage from './app/academics/page'
import CertificationPage from './app/certification/page'
import GalleryPage from './app/gallery/page'
import ContactPage from './app/contact/page'

export default function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/profile" element={<ProfilePage />} />
        <Route path="/martial-art" element={<AchievementsPage />} />
        <Route path="/achievements" element={<Navigate to="/martial-art" replace />} />
        <Route path="/academics" element={<AcademicsPage />} />
        <Route path="/certification" element={<CertificationPage />} />
        <Route path="/certifications" element={<Navigate to="/certification" replace />} />
        <Route path="/gallery" element={<GalleryPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="*" element={<HomePage />} />
      </Routes>
    </Layout>
  )
}
