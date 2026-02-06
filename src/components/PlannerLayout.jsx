import React from 'react';

const PlannerLayout = ({ children }) => {
  return (
    <div className="planner-container">
      <header style={{ marginBottom: '2rem', textAlign: 'center' }}>
        <h1 style={{
          fontSize: '2.5rem',
          fontWeight: '700',
          color: 'var(--text-primary)',
          marginBottom: '0.5rem'
        }}>
          Family Planner
        </h1>
        <p style={{ color: 'var(--text-secondary)' }}>Organize your family moments together</p>
      </header>

      <main className="glass-panel" style={{ padding: '20px', minHeight: '600px' }}>
        {children}
      </main>

      <footer className="planner-footer">
        <div className="footer-glass-bar">
          <a href="https://www.skku.edu" target="_blank" rel="noopener noreferrer" className="footer-link">
            성균관대학교
          </a>
          <a href="https://coe.skku.edu" target="_blank" rel="noopener noreferrer" className="footer-link">
            성균관대학교 사범대학
          </a>
          <a href="https://eportal.skku.edu/" target="_blank" rel="noopener noreferrer" className="footer-link">
            킹고ID LOGIN
          </a>
        </div>
      </footer>
    </div>
  );
};

export default PlannerLayout;
