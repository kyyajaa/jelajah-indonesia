import { Routes, Route, Navigate } from 'react-router-dom'
import Layout from './components/layout/Layout'
import Beranda from './pages/Beranda'
import Destinasi from './pages/Destinasi'
import DetailDestinasi from './pages/DetailDestinasi'
import Pengalaman from './pages/Pengalaman'
import PaketWisata from './pages/PaketWisata'
import Galeri from './pages/Galeri'
import Testimoni from './pages/Testimoni'
import TentangKami from './pages/TentangKami'
import Kontak from './pages/Kontak'
import Checkout from './pages/Checkout'
import ETicket from './pages/ETicket'
import Masuk from './pages/Masuk'
import Daftar from './pages/Daftar'
import NotFound from './pages/NotFound'

export default function App() {
  return (
    <Routes>
      <Route path="/masuk" element={<Masuk />} />
      <Route path="/daftar" element={<Daftar />} />
      <Route element={<Layout />}>
        <Route path="/" element={<Navigate to="/beranda" replace />} />
        <Route path="/beranda" element={<Beranda />} />
        <Route path="/destinasi" element={<Destinasi />} />
        <Route path="/destinasi/:slug" element={<DetailDestinasi />} />
        <Route path="/pengalaman" element={<Pengalaman />} />
        <Route path="/paket-wisata" element={<PaketWisata />} />
        <Route path="/galeri" element={<Galeri />} />
        <Route path="/testimoni" element={<Testimoni />} />
        <Route path="/tentang-kami" element={<TentangKami />} />
        <Route path="/kontak" element={<Kontak />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/e-ticket" element={<ETicket />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}
