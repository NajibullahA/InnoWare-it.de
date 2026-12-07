import React from 'react';
import { Outlet } from 'react-router-dom';
import Navbar from './Navbar';
import Footer from './Footer';
import SEOManager from './SEOManager';
import ScrollToHash from './ScrollToHash';

const Layout = () => {
  return (
    <div className="min-h-screen bg-background text-text-primary flex flex-col">
      <SEOManager />
      <ScrollToHash />
      <Navbar />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
};

export default Layout;
