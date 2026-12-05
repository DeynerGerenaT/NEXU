import { Routes, Route } from 'react-router-dom';
import Layout from './components/Layout.jsx';
import Home from './pages/Home.jsx';
import Cctv from './pages/Cctv.jsx';
import Steam from './pages/Steam.jsx';
import Prototipado from './pages/Prototipado.jsx';
import Contacto from './pages/Contacto.jsx';

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="cableado-cctv" element={<Cctv />} />
        <Route path="steam" element={<Steam />} />
        <Route path="prototipado" element={<Prototipado />} />
        <Route path="contacto" element={<Contacto />} />
        <Route path="*" element={<Home />} />
      </Route>
    </Routes>
  );
}
