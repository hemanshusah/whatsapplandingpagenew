import React from 'react';
import Header from '../organisms/Header';
import Footer from '../organisms/Footer';

export default function MainLayout({ children }) {
  return (
    <>
      <Header />
      <main className="overflow-hidden">
        {children}
      </main>
      <Footer />
    </>
  );
}
