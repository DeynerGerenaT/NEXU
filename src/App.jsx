import { Routes, Route } from 'react-router-dom';
import Layout from './components/Layout.jsx';
import Home from './pages/Home.jsx';
import Cctv from './pages/Cctv.jsx';
import Steam from './pages/Steam.jsx';
import Prototipado from './pages/Prototipado.jsx';
import Contacto from './pages/Contacto.jsx';
import AdminLayout from './components/AdminLayout.jsx';
import Login from './pages/admin/Login.jsx';
import Dashboard from './pages/admin/Dashboard.jsx';
import Clientes from './pages/admin/Clientes.jsx';
import Proyectos from './pages/admin/Proyectos.jsx';
import Productos from './pages/admin/Productos.jsx';
import Galeria from './pages/admin/Galeria.jsx';
import Mensajes from './pages/admin/Mensajes.jsx';
import Modulos from './pages/admin/Modulos.jsx';
import Homepage from './pages/admin/Homepage.jsx';
import Cuenta from './pages/admin/Cuenta.jsx';

export default function App() {
  return <Routes>
    <Route element={<Layout />}>
      <Route index element={<Home />} />
      <Route path="cableado-cctv" element={<Cctv />} />
      <Route path="steam" element={<Steam />} />
      <Route path="prototipado" element={<Prototipado />} />
      <Route path="contacto" element={<Contacto />} />
    </Route>
    <Route path="/admin/login" element={<Login />} />
    <Route path="/admin" element={<AdminLayout />}>
      <Route index element={<Dashboard />} />
      <Route path="pagina-principal" element={<Homepage />} />
      <Route path="clientes" element={<Clientes />} />
      <Route path="proyectos" element={<Proyectos />} />
      <Route path="productos" element={<Productos />} />
      <Route path="galeria" element={<Galeria />} />
      <Route path="modulos" element={<Modulos />} />
      <Route path="mensajes" element={<Mensajes />} />
      <Route path="cuenta" element={<Cuenta />} />
    </Route>
    <Route path="*" element={<Home />} />
  </Routes>;
}
