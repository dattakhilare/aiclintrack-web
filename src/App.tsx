import { Routes, Route } from 'react-router-dom';
import Layout from '@/components/Layout';
import Home from '@/pages/Home';
import Ctms from '@/pages/Ctms';
import Etmf from '@/pages/Etmf';
import Edc from '@/pages/Edc';
import Iwrs from '@/pages/Iwrs';
import Demo from '@/pages/Demo';
import Contact from '@/pages/Contact';
import NotFound from '@/pages/NotFound';

/**
 * Route tree shared by the client (BrowserRouter) and the prerenderer
 * (StaticRouter). Keep this router-agnostic so both entry points can wrap it.
 */
function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/ctms" element={<Ctms />} />
        <Route path="/etmf" element={<Etmf />} />
        <Route path="/edc" element={<Edc />} />
        <Route path="/iwrs" element={<Iwrs />} />
        <Route path="/demo" element={<Demo />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}

export default App;
