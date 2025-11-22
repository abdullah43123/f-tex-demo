// src/App.jsx
import React from 'react';
import Layout from './components/layout/Layout';
import Hero from './components/sections/Hero';
import Portfolio from './components/sections/Portfolio';
import Process from './components/sections/Process';
import Services from './components/sections/Services';
import FactoryRescue from './components/sections/FactoryRescue';
import Metrics from './components/sections/Metrics';
import Warranty from './components/sections/Warranty';
import Contact from './components/sections/Contact';

function App() {
  return (
    <Layout>
      <Hero />
      <Portfolio />
      <Process />
      <Services />
      <FactoryRescue />
      <Metrics />
      <Warranty />
      <Contact />
    </Layout>
  );
}

export default App;