import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { StoreProvider } from './context/StoreContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ToastContainer from './components/ToastContainer';
import AuthModal from './components/AuthModal';
import Home from './pages/Home';
import Collections from './pages/Collections';
import Bridal from './pages/Bridal';
import Accessories from './pages/Accessories';
import Lookbook from './pages/Lookbook';
import Atelier from './pages/Atelier';
import Cart from './pages/Cart';
import Wishlist from './pages/Wishlist';
import './index.css';

function AppContent() {
    const [authOpen, setAuthOpen] = useState(false);

    return (
        <>
            <Navbar onAuthOpen={() => setAuthOpen(true)} />
            {authOpen && <AuthModal onClose={() => setAuthOpen(false)} />}
            <ToastContainer />
            <main>
                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/collections" element={<Collections />} />
                    <Route path="/bridal" element={<Bridal />} />
                    <Route path="/accessories" element={<Accessories />} />
                    <Route path="/lookbook" element={<Lookbook />} />
                    <Route path="/atelier" element={<Atelier />} />
                    <Route path="/cart" element={<Cart />} />
                    <Route path="/wishlist" element={<Wishlist />} />
                    <Route path="/orders" element={<Cart />} />
                    <Route path="*" element={<Home />} />
                </Routes>
            </main>
            <Footer />
        </>
    );
}

export default function App() {
    return (
        <StoreProvider>
            <Router>
                <AppContent />
            </Router>
        </StoreProvider>
    );
}
