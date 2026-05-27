import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';

// Import Pages
import Home from './pages/Home';
import Properties from './pages/Properties';
import PropertyDetail from './pages/PropertyDetail';
import Services from './pages/Services';
import About from './pages/About';
import Contact from './pages/Contact';

// FAQ Section can be imported globally or per page, we import it inside Home & Services
import FAQSection from './components/FAQSection';

function App() {
  return (
    <ThemeProvider>
      <Router>
        {/* ScrollToTop resets scroll coordinate on route change and renders floating up button */}
        <ScrollToTop />
        
        <div className="flex min-h-screen flex-col bg-slate-50 text-slate-800 transition-colors duration-300 dark:bg-slate-950 dark:text-slate-100">
          {/* Header Navigation */}
          <Navbar />
          
          {/* Main Content Area */}
          <main className="flex-grow">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/properties" element={<Properties />} />
              <Route path="/properties/:id" element={<PropertyDetail />} />
              <Route path="/services" element={
                <div className="space-y-12 pb-16">
                  <Services />
                  <FAQSection />
                </div>
              } />
              <Route path="/about" element={<About />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="*" element={
                <div className="mx-auto max-w-7xl px-4 py-24 text-center animate-fade-in">
                  <h2 className="text-2xl font-bold text-slate-800 dark:text-white">Page Not Found</h2>
                  <p className="mt-2 text-slate-500 dark:text-slate-400">The page you are looking for does not exist.</p>
                  <Link
                    to="/"
                    className="mt-6 inline-flex items-center space-x-2 rounded-xl bg-amber-600 px-6 py-3 text-sm font-bold text-white shadow-md hover:bg-amber-500 transition-all duration-300"
                  >
                    <span>Go Home</span>
                  </Link>
                </div>
              } />
            </Routes>
          </main>
          
          {/* Footer Area */}
          <Footer />
        </div>
      </Router>
    </ThemeProvider>
  );
}

export default App;
