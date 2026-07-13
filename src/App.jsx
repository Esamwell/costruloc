import { useState } from 'react';
import HardwareStore from './HardwareStore';
import Story from './Story';
import './index.css';

function App() {
  const [revealed, setRevealed] = useState(false);
  const [transitioning, setTransitioning] = useState(false);

  const handleReveal = () => {
    setTransitioning(true);
    setTimeout(() => {
      setRevealed(true);
      window.scrollTo(0, 0);
      setTransitioning(false);
    }, 1500); // 1.5 seconds fade transition
  };

  return (
    <>
      <div className={`transition-overlay ${transitioning ? 'active' : ''}`}></div>
      {!revealed ? (
        <HardwareStore onReveal={handleReveal} />
      ) : (
        <Story />
      )}
    </>
  );
}

export default App;
