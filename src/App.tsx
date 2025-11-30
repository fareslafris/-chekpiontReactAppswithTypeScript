import React from 'react';
import logo from './logo.svg';
import './App.css';
import Greeting from './components/Greeting'; 
import Counter from './components/Counter';

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <img src={logo} className="App-logo" alt="logo" />
        <Greeting name="FARES" />
        <Counter />
        
      </header>
    </div>
  );
}

export default App;
