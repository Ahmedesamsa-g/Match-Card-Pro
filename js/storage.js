/**
 * MatchCard Pro - Storage Manager
 */

const STORAGE_KEYS = {
  USER: 'mcp_user',
  STATS: 'mcp_stats',
  CARDS: 'mcp_cards'
};

const Storage = {
  // User Management
  getUser: () => {
    const user = localStorage.getItem(STORAGE_KEYS.USER);
    return user ? JSON.parse(user) : null;
  },
  
  saveUser: (userData) => {
    localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(userData));
    // Initialize stats if not present
    if (!localStorage.getItem(STORAGE_KEYS.STATS)) {
      Storage.saveStats({ matches: 0, cards: 0, goals: 0, assists: 0 });
    }
    // Initialize cards if not present
    if (!localStorage.getItem(STORAGE_KEYS.CARDS)) {
      localStorage.setItem(STORAGE_KEYS.CARDS, JSON.stringify([]));
    }
  },

  logout: () => {
    localStorage.removeItem(STORAGE_KEYS.USER);
    window.location.href = 'index.html';
  },

  // Stats Management
  getStats: () => {
    const stats = localStorage.getItem(STORAGE_KEYS.STATS);
    return stats ? JSON.parse(stats) : { matches: 0, cards: 0, goals: 0, assists: 0 };
  },

  saveStats: (stats) => {
    localStorage.setItem(STORAGE_KEYS.STATS, JSON.stringify(stats));
  },

  // Card Requests Management
  getCards: () => {
    const cards = localStorage.getItem(STORAGE_KEYS.CARDS);
    return cards ? JSON.parse(cards) : [];
  },

  addCard: (cardData) => {
    const cards = Storage.getCards();
    const newCard = {
      id: 'card_' + Date.now(),
      status: 'pending',
      createdAt: Date.now(),
      readyAt: Date.now() + (45 * 60 * 1000), // 45 minutes from now
      ...cardData
    };
    cards.unshift(newCard); // Add to beginning
    localStorage.setItem(STORAGE_KEYS.CARDS, JSON.stringify(cards));
    
    // Update stats
    const stats = Storage.getStats();
    stats.cards += 1;
    Storage.saveStats(stats);
    
    return newCard;
  },

  updateCardStatus: (cardId, status) => {
    const cards = Storage.getCards();
    const index = cards.findIndex(c => c.id === cardId);
    if (index !== -1) {
      cards[index].status = status;
      localStorage.setItem(STORAGE_KEYS.CARDS, JSON.stringify(cards));
    }
  },
  
  deleteCard: (cardId) => {
    const cards = Storage.getCards();
    const newCards = cards.filter(c => c.id !== cardId);
    localStorage.setItem(STORAGE_KEYS.CARDS, JSON.stringify(newCards));

    const stats = Storage.getStats();
    stats.cards = Math.max(0, stats.cards - 1);
    Storage.saveStats(stats);
  }
};
