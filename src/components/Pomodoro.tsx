import { useState, useEffect, useRef } from 'react';

export default function Pomodoro() {
  const [activeTab, setActiveTab] = useState<'pomodoro' | 'shortBreak' | 'longBreak'>('pomodoro');
  const [timeLeft, setTimeLeft] = useState(25 * 60);
  const [isActive, setIsActive] = useState(false);
  
  const [durations, setDurations] = useState({
    pomodoro: 25 * 60,
    shortBreak: 5 * 60,
    longBreak: 15 * 60
  });

  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    audioRef.current = new Audio('https://assets.mixkit.co/active_storage/sfx/2869/2869-preview.mp3');
  }, []);

  useEffect(() => {
    let interval: ReturnType<typeof setInterval> | null = null;

    if (isActive && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft((time) => time - 1);
      }, 1000);
    } else if (isActive && timeLeft === 0) {
      audioRef.current?.play();
      setIsActive(false);
    }

    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isActive, timeLeft]);

  const handleTabChange = (tab: 'pomodoro' | 'shortBreak' | 'longBreak') => {
    setActiveTab(tab);
    setTimeLeft(durations[tab]);
    setIsActive(false);
  };

  const toggleTimer = () => setIsActive(!isActive);
  const resetTimer = () => {
    setIsActive(false);
    setTimeLeft(durations[activeTab]);
  };

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  const handleDurationChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newMinutes = parseInt(e.target.value) || 1;
    const newSeconds = newMinutes * 60;
    setDurations(prev => ({
      ...prev,
      [activeTab]: newSeconds
    }));
    if (!isActive) {
      setTimeLeft(newSeconds);
    }
  };

  const progress = ((durations[activeTab] - timeLeft) / durations[activeTab]) * 100;

  return (
    <div className="main-content" style={{ display: 'flex', flexDirection: 'column' }}>
      <div style={{ display: 'flex', justifyContent: 'flex-end', width: '100%' }}>
        <button className="btn-icon">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="3"></circle>
            <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"></path>
          </svg>
        </button>
      </div>

      <div className="pomodoro-container">
        <div className="pomodoro-tabs">
          <button 
            className={`tab ${activeTab === 'pomodoro' ? 'active' : ''}`}
            onClick={() => handleTabChange('pomodoro')}
          >
            Pomodoro
          </button>
          <button 
            className={`tab ${activeTab === 'shortBreak' ? 'active' : ''}`}
            onClick={() => handleTabChange('shortBreak')}
          >
            Courte pause
          </button>
          <button 
            className={`tab ${activeTab === 'longBreak' ? 'active' : ''}`}
            onClick={() => handleTabChange('longBreak')}
          >
            Longue pause
          </button>
        </div>

        <div className="timer-circle-container">
          <svg viewBox="0 0 100 100" style={{ width: '100%', height: '100%', transform: 'rotate(-90deg)' }}>
            <circle cx="50" cy="50" r="45" fill="none" stroke="#eff6ff" strokeWidth="4" />
            <circle cx="50" cy="50" r="45" fill="none" stroke="var(--primary-blue)" strokeWidth="4" 
                    strokeDasharray="283" strokeDashoffset={283 - (283 * progress) / 100} 
                    style={{ transition: 'stroke-dashoffset 1s linear' }} />
          </svg>
          <div className="timer-text">{formatTime(timeLeft)}</div>
        </div>

        <div className="timer-controls">
          <button className="btn-icon" onClick={resetTimer}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M3 2v6h6"></path>
              <path d="M3 13a9 9 0 1 0 3-7.7L3 8"></path>
            </svg>
          </button>
          <button className="btn-play" onClick={toggleTimer}>
            {isActive ? (
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="6" y="4" width="4" height="16"></rect>
                <rect x="14" y="4" width="4" height="16"></rect>
              </svg>
            ) : (
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <polygon points="5 3 19 12 5 21 5 3"></polygon>
              </svg>
            )}
          </button>
          <button className="btn-icon" onClick={() => { setIsActive(false); setTimeLeft(0); }}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polygon points="5 4 15 12 5 20 5 4"></polygon>
              <line x1="19" y1="5" x2="19" y2="19"></line>
            </svg>
          </button>
        </div>

        <div style={{ marginTop: '2rem', display: 'flex', alignItems: 'center', gap: '0.75rem', color: 'var(--text-secondary)' }}>
          <label style={{ fontSize: '0.875rem', fontWeight: 500 }}>Temps ({activeTab === 'pomodoro' ? 'Pomodoro' : activeTab === 'shortBreak' ? 'Courte pause' : 'Longue pause'}) :</label>
          <div style={{ display: 'flex', alignItems: 'center', background: 'var(--bg-sidebar)', borderRadius: '8px', padding: '0.25rem' }}>
            <input 
              type="number" 
              value={Math.floor(durations[activeTab] / 60)} 
              onChange={handleDurationChange}
              disabled={isActive}
              style={{ 
                width: '50px', 
                padding: '0.25rem', 
                border: 'none',
                background: 'transparent',
                textAlign: 'center',
                fontWeight: 600,
                color: 'var(--text-primary)',
                outline: 'none'
              }}
              min="1"
            />
            <span style={{ fontSize: '0.875rem', paddingRight: '0.5rem' }}>min</span>
          </div>
        </div>
      </div>
    </div>
  );
}
