import React from 'react';
import { BrowserRouter as Router, Routes } from 'react-router-dom';
import { renderRoutes } from './routes';
import NavigationMenu from './Component/NavigationMenu';

const App = () => {
  return (
    <Router>
      <div className="app-container">
        <NavigationMenu />
        <main className="content-container">
          <Routes>
            {renderRoutes()}
          </Routes>
        </main>
      </div>
    </Router>
  );
};

export default App;
