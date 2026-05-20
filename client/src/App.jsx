import { useState } from 'react';
import Header from './components/Header';
import Calculator from './components/Calculator';
import SectorExplorer from './components/SectorExplorer';
import Methodology from './components/Methodology';
import Footer from './components/Footer';

export default function App() {
  const [activeTab, setActiveTab] = useState('calculator');

  return (
    <>
      <Header activeTab={activeTab} onTabChange={setActiveTab} />
      <main className="page">
        {activeTab === 'calculator' && <Calculator />}
        {activeTab === 'sectors' && <SectorExplorer />}
        {activeTab === 'methodology' && <Methodology />}
      </main>
      <Footer />
    </>
  );
}
