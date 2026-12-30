import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import TextForm from './components/TextForm';

function App() {
  const [mode, setMode] = useState('light');

  const toggleMode = () => {
    if (mode === 'light') {
      setMode('dark');
    } else {
      setMode('light');
    }
  };

  useEffect(() => {
    document.title = mode === 'dark'
      ? 'TextUtils - Dark Mode'
      : 'TextUtils - Light Mode';
  }, [mode]);

  return (
    <div
      style={{
        backgroundColor: mode === 'dark' ? '#212529' : 'white',
        color: mode === 'dark' ? 'white' : 'black',
        minHeight: '100vh'
      }}
    >
      <Navbar />
      <h1 className='mt-4 mx-5'>Enter the Text to Analyze !</h1>
      <TextForm mode={mode} />

      <div className="mx-5 my-3">
        <button className="btn btn-primary" onClick={toggleMode}>
          {mode === 'light' ? 'Enable Dark Mode' : 'Enable Light Mode'}
        </button>
      </div>
    </div>
  );
}

export default App;