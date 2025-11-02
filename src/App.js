import './App.css';
import { useState } from 'react';

function App() {
  const [searchTerm, setSearchTerm] = useState('');

  const babyNames = [
    { name: 'Naira', meaning: 'Shining, Radiant', origin: 'Arabic/Indian', popularity: '⭐⭐⭐⭐⭐' },
    { name: 'Navya', meaning: 'New, Young, Praise Worthy', origin: 'Sanskrit', popularity: '⭐⭐⭐⭐⭐' },
    { name: 'Nisha', meaning: 'Night', origin: 'Sanskrit', popularity: '⭐⭐⭐⭐⭐' },
    { name: 'Nitya', meaning: 'Eternal, Always', origin: 'Sanskrit', popularity: '⭐⭐⭐⭐⭐' },
    { name: 'Naina', meaning: 'Eyes', origin: 'Sanskrit', popularity: '⭐⭐⭐⭐⭐' },
    { name: 'Nyla', meaning: 'Winner, Achiever', origin: 'Arabic', popularity: '⭐⭐⭐⭐⭐' },
    { name: 'Nova', meaning: 'New Star', origin: 'Latin', popularity: '⭐⭐⭐⭐⭐' },
    { name: 'Neha', meaning: 'Love, Affection', origin: 'Sanskrit', popularity: '⭐⭐⭐⭐⭐' },
    { name: 'Nidhi', meaning: 'Treasure, Wealth', origin: 'Sanskrit', popularity: '⭐⭐⭐⭐' },
    { name: 'Nikita', meaning: 'Victorious', origin: 'Sanskrit/Greek', popularity: '⭐⭐⭐⭐' },
    { name: 'Noor', meaning: 'Light, Divine Light', origin: 'Arabic', popularity: '⭐⭐⭐⭐⭐' },
    { name: 'Natasha', meaning: 'Born on Christmas', origin: 'Russian', popularity: '⭐⭐⭐⭐' },
    { name: 'Naomi', meaning: 'Pleasant, Beautiful', origin: 'Hebrew', popularity: '⭐⭐⭐⭐⭐' },
    { name: 'Nina', meaning: 'Grace, Favor', origin: 'Spanish/Russian', popularity: '⭐⭐⭐⭐' },
    { name: 'Nandini', meaning: 'Delightful, Daughter', origin: 'Sanskrit', popularity: '⭐⭐⭐⭐' },
    { name: 'Nayra', meaning: 'Bright Light', origin: 'Arabic', popularity: '⭐⭐⭐⭐' },
    { name: 'Niyati', meaning: 'Destiny, Fate', origin: 'Sanskrit', popularity: '⭐⭐⭐⭐' },
    { name: 'Nishita', meaning: 'Alert, Sharp', origin: 'Sanskrit', popularity: '⭐⭐⭐' },
    { name: 'Nayantara', meaning: 'Star of the Eye', origin: 'Sanskrit', popularity: '⭐⭐⭐⭐' },
    { name: 'Nila', meaning: 'Blue, Sapphire', origin: 'Sanskrit', popularity: '⭐⭐⭐⭐' },
    { name: 'Niyara', meaning: 'Unique, Special', origin: 'Arabic', popularity: '⭐⭐⭐⭐' },
    { name: 'Nishka', meaning: 'Honest, Pure Gold', origin: 'Sanskrit', popularity: '⭐⭐⭐⭐' },
    { name: 'Naysa', meaning: 'Miracle', origin: 'Hebrew', popularity: '⭐⭐⭐⭐' },
    { name: 'Nithya', meaning: 'Eternal, Constant', origin: 'Sanskrit', popularity: '⭐⭐⭐⭐' },
    { name: 'Nayara', meaning: 'Bright, Shining', origin: 'Arabic', popularity: '⭐⭐⭐' },
    { name: 'Nishtha', meaning: 'Faith, Devotion', origin: 'Sanskrit', popularity: '⭐⭐⭐⭐' },
    { name: 'Nyra', meaning: 'Beauty of Goddess Saraswati', origin: 'Sanskrit', popularity: '⭐⭐⭐⭐⭐' },
    { name: 'Nainika', meaning: 'Goddess Durga', origin: 'Sanskrit', popularity: '⭐⭐⭐' },
    { name: 'Nishvi', meaning: 'Peaceful, Calm', origin: 'Sanskrit', popularity: '⭐⭐⭐' },
    { name: 'Naysha', meaning: 'Special, Unique', origin: 'Modern', popularity: '⭐⭐⭐⭐' }
  ];

  const filteredNames = babyNames.filter(baby =>
    baby.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    baby.meaning.toLowerCase().includes(searchTerm.toLowerCase()) ||
    baby.origin.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="App">
      <div className="header">
        <h1 className="title">✨ Beautiful Baby Girl Names ✨</h1>
        <p className="subtitle">Trending & Popular Names Starting with "N"</p>
        <div className="search-container">
          <input
            type="text"
            className="search-input"
            placeholder="🔍 Search by name, meaning, or origin..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <div className="stats">
          <span className="stat-badge">Total Names: {babyNames.length}</span>
          <span className="stat-badge">Showing: {filteredNames.length}</span>
        </div>
      </div>

      <div className="names-grid">
        {filteredNames.map((baby, index) => (
          <div className="name-card" key={index}>
            <div className="name-header">
              <h2 className="name">{baby.name}</h2>
              <span className="popularity">{baby.popularity}</span>
            </div>
            <div className="name-details">
              <p className="meaning">
                <span className="label">Meaning:</span> {baby.meaning}
              </p>
              <p className="origin">
                <span className="label">Origin:</span> {baby.origin}
              </p>
            </div>
          </div>
        ))}
      </div>

      {filteredNames.length === 0 && (
        <div className="no-results">
          <p>No names found matching "{searchTerm}"</p>
          <button className="clear-btn" onClick={() => setSearchTerm('')}>
            Clear Search
          </button>
        </div>
      )}

      <footer className="footer">
        <p>💝 Choose the perfect name for your little princess 💝</p>
      </footer>
    </div>
  );
}

export default App;
