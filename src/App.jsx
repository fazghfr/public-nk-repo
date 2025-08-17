import { useState } from 'react';
import Navbar from './components/Navbar';
import Home from './components/Home';
import About from './components/About';
import Contact from './components/Contact';
// import PrivacyPolicy from './components/PrivacyPolicy';
// import TermsOfService from './components/TermsOfService';
import './App.css';

function App() {
  const [activePage, setActivePage] = useState('home');

  const renderPage = () => {
    switch (activePage) {
      case 'about':
        return <AbFout />;
      case 'contact':
        return <Contact />;
      // case 'privacy':
      //   return <PrivacyPolicy />;
      // case 'terms':
      //   return <TermsOfService />;
      default:
        return <Home />;
    }
  };

  return (
    <div className="App">
      <Navbar setActivePage={setActivePage} />
      <main>
        {renderPage()}
      </main>
      <footer className="footer">
        <div className="footer-content">
          <p>&copy; {new Date().getFullYear()} Your Business. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}

export default App;
