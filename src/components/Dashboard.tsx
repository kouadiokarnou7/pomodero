import TaskManager from './TaskManager';

export default function Dashboard() {
  return (
    <div className="main-content">
      <h1 className="page-title">Tableau de bord</h1>
      
      <div className="dashboard-grid">
        
        {/* Left Column */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          <div className="card" style={{ flex: 1, justifyContent: 'center' }}>
            <h3 style={{ color: 'var(--text-secondary)', fontWeight: 500, marginBottom: '0.5rem' }}>Temps total</h3>
            <div style={{ fontSize: '3rem', fontWeight: 700 }}>14h 25m</div>
          </div>
          
          <div className="card" style={{ alignItems: 'center' }}>
            <h3 className="card-title" style={{ width: '100%' }}>Objectif quotidien</h3>
            <div style={{ position: 'relative', width: '150px', height: '150px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <svg viewBox="0 0 36 36" style={{ width: '100%', height: '100%' }}>
                <path
                  d="M18 2.0845
                    a 15.9155 15.9155 0 0 1 0 31.831
                    a 15.9155 15.9155 0 0 1 0 -31.831"
                  fill="none"
                  stroke="#eff6ff"
                  strokeWidth="4"
                />
                <path
                  d="M18 2.0845
                    a 15.9155 15.9155 0 0 1 0 31.831
                    a 15.9155 15.9155 0 0 1 0 -31.831"
                  fill="none"
                  stroke="var(--primary-blue)"
                  strokeWidth="4"
                  strokeDasharray="52, 100"
                />
              </svg>
              <div style={{ position: 'absolute', fontSize: '1.5rem', fontWeight: 'bold' }}>52%</div>
            </div>
          </div>
        </div>

        {/* Middle Column */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          <div className="card">
            <h3 className="card-title">Pomodoros aujourd'hui</h3>
            <div className="stat-number">8</div>
            <div className="stat-subtitle" style={{ color: 'var(--coral)' }}>+2 vs hier</div>
          </div>
          
          <div className="card">
            <h3 className="card-title">Tâches complétées</h3>
            <div className="stat-number" style={{ color: 'var(--coral)' }}>12</div>
            <div className="stat-subtitle" style={{ color: 'var(--primary-blue)' }}>80% de l'objectif</div>
          </div>
          
          <div className="card" style={{ flex: 1 }}>
            <TaskManager />
          </div>
        </div>

        {/* Right Column */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          <div className="card" style={{ flex: 1 }}>
            <h3 className="card-title">Productivité dans le temps</h3>
            <div style={{ width: '100%', height: '100px', background: 'linear-gradient(180deg, rgba(59,130,246,0.1) 0%, rgba(255,255,255,0) 100%)', marginTop: 'auto', borderRadius: '8px', position: 'relative' }}>
              <svg viewBox="0 0 100 50" preserveAspectRatio="none" style={{ width: '100%', height: '100%', position: 'absolute', bottom: 0 }}>
                <path d="M0 50 C 20 10, 40 40, 50 40 C 70 40, 80 10, 100 20 L100 50 L0 50 Z" fill="url(#grad)" />
                <path d="M0 50 C 20 10, 40 40, 50 40 C 70 40, 80 10, 100 20" fill="none" stroke="var(--primary-blue)" strokeWidth="2" />
                <defs>
                  <linearGradient id="grad" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="rgba(59,130,246,0.5)" />
                    <stop offset="100%" stopColor="rgba(255,118,117,0.5)" />
                  </linearGradient>
                </defs>
              </svg>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', color: 'var(--text-secondary)', marginTop: '0.5rem' }}>
              <span>Lun</span><span>Mar</span><span>Mer</span><span>Jeu</span><span>Ven</span><span>Sam</span><span>Dim</span>
            </div>
          </div>

          <div className="card" style={{ flex: 1 }}>
            <h3 className="card-title">Statistiques hebdomadaires</h3>
            <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', height: '100px', marginTop: 'auto' }}>
              {[
                { blue: 80, coral: 40 },
                { blue: 50, coral: 60 },
                { blue: 40, coral: 60 },
                { blue: 90, coral: 70 },
                { blue: 30, coral: 20 },
                { blue: 70, coral: 45 },
                { blue: 95, coral: 55 }
              ].map((data, i) => (
                <div key={i} style={{ display: 'flex', gap: '2px', height: '100%', alignItems: 'flex-end' }}>
                  <div style={{ width: '12px', height: `${data.blue}%`, backgroundColor: 'var(--primary-blue)', borderRadius: '4px 4px 0 0' }}></div>
                  <div style={{ width: '12px', height: `${data.coral}%`, backgroundColor: 'var(--coral)', borderRadius: '4px 4px 0 0' }}></div>
                </div>
              ))}
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', color: 'var(--text-secondary)', marginTop: '0.5rem' }}>
              <span>lun</span><span>mar</span><span>mer</span><span>jeu</span><span>ven</span><span>sam</span><span>dim</span>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
