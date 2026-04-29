function Header() {
  return (
    <header className="app-header">
      {/* Header content: app title and short supporting subtitle */}
      <div className="header-content">  
        <div className="header-text">
          <h1 className="header-title">JobTrackr</h1>
          <p className="header-subtitle">Track your applications here</p>
        </div>
      </div>
    </header>
  );
}

export default Header;
