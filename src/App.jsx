import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import ScrollToTop from './components/ui/ScrollToTop';
import PageTransition from './components/ui/PageTransition';
import Home from './pages/Home';
import Services from './pages/Services';
import About from './pages/About';
import Docs from './pages/Docs';
import Contact from './pages/Contact';

function App() {
  return (
    <Router>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={
            <PageTransition>
              <Home />
            </PageTransition>
          } />
        </Route>
        <Route path="/about" element={<Layout />}>
          <Route index element={
            <PageTransition>
              <About />
            </PageTransition>
          } />
        </Route>
        <Route path="/services" element={<Layout />}>
          <Route index element={
            <PageTransition>
              <Services />
            </PageTransition>
          } />
        </Route>
        <Route path="/docs" element={<Layout />}>
          <Route index element={
            <PageTransition>
              <Docs />
            </PageTransition>
          } />
        </Route>
        <Route path="/contact" element={<Layout />}>
          <Route index element={
            <PageTransition>
              <Contact />
            </PageTransition>
          } />
        </Route>
        {/* Catch-all route for any undefined paths */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
}

export default App;