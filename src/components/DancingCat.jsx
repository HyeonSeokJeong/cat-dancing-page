import { useState } from 'react';
import catSvg from '../assets/images/cat.svg';
import './DancingCat.css';

function DancingCat() {
  const [isPlaying, setIsPlaying] = useState(true);
  const [danceStyle, setDanceStyle] = useState('dance');

  const danceStyles = [
    { id: 'dance', name: 'Dance' },
    { id: 'bounce', name: 'Bounce' },
    { id: 'spin', name: 'Spin' },
    { id: 'shake', name: 'Shake' },
  ];

  const toggleAnimation = () => {
    setIsPlaying(!isPlaying);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      toggleAnimation();
    }
  };

  return (
    <div className="dancing-cat-container">
      <h1 className="title">Dancing Cat</h1>

      <div
        className={`cat-wrapper ${isPlaying ? danceStyle : 'paused'}`}
        onClick={toggleAnimation}
        onKeyDown={handleKeyDown}
        role="button"
        tabIndex={0}
        aria-label={isPlaying ? 'Click to pause animation' : 'Click to play animation'}
      >
        <img
          src={catSvg}
          alt="Dancing Cat"
          className="cat-image"
        />

        {/* Sparkles */}
        {isPlaying && (
          <>
            <span className="sparkle sparkle-1">*</span>
            <span className="sparkle sparkle-2">*</span>
            <span className="sparkle sparkle-3">*</span>
            <span className="sparkle sparkle-4">*</span>
          </>
        )}
      </div>

      <div className="controls">
        <button
          className={`control-btn ${isPlaying ? 'active' : ''}`}
          onClick={toggleAnimation}
          aria-label={isPlaying ? 'Pause' : 'Play'}
        >
          {isPlaying ? 'Pause' : 'Play'}
        </button>

        <div className="style-selector">
          {danceStyles.map((style) => (
            <button
              key={style.id}
              className={`style-btn ${danceStyle === style.id ? 'selected' : ''}`}
              onClick={() => setDanceStyle(style.id)}
              disabled={!isPlaying}
            >
              {style.name}
            </button>
          ))}
        </div>
      </div>

      <p className="hint">Click the cat or press the button to toggle animation!</p>
    </div>
  );
}

export default DancingCat;
