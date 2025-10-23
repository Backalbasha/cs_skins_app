import { useState, useEffect } from 'react';
import './App.css'; // Import the CSS file
import CollectionList from './components/CollectionList';
import SkinsList from './components/SkinsList';
import SkinDetails from './components/SkinDetails';
import AddCollectionForm from './components/AddCollectionForm';
import AddSkinForm from './components/AddSkinForm';
import EditModal from './components/EditModal';
import LoginPage from './components/LoginPage';
import RegisterPage from './components/RegisterPage';
import Wishlist from './components/Wishlist';
import { getAuthHeaders } from './utils/api';

function App() {
  const [collections, setCollections] = useState([]);
  const [skins, setSkins] = useState([]);
  const [selectedCollection, setSelectedCollection] = useState(null);
  const [selectedSkin, setSelectedSkin] = useState(null);
  const [editingItem, setEditingItem] = useState(null);
  const [view, setView] = useState('main'); // 'main', 'login', 'register', 'wishlist'
  const [currentUser, setCurrentUser] = useState(null);
  const [wishlist, setWishlist] = useState([]);
  const [skinSearchTerm, setSkinSearchTerm] = useState('');
  const [collectionSearchTerm, setCollectionSearchTerm] = useState(''); // <-- NEW: State for collection search

  useEffect(() => {
    const token = localStorage.getItem('token');
    const user = localStorage.getItem('user');
    if (token && user) {
      setCurrentUser(JSON.parse(user));
    }
    fetchCollections();
    fetchAllSkins();
  }, []);

  useEffect(() => {
    if (currentUser) {
      fetchWishlist();
    } else {
      setWishlist([]);
    }
  }, [currentUser]);

  const fetchCollections = async () => {
    const response = await fetch('http://localhost:5000/api/collections');
    const data = await response.json();
    setCollections(data);
  };

  const fetchAllSkins = async () => {
    const response = await fetch('http://localhost:5000/api/skins');
    const data = await response.json();
    setSkins(data);
  };

  const fetchWishlist = async () => {
    try {
      const response = await fetch('http://localhost:5000/api/wishlist', { headers: getAuthHeaders() });
      if (!response.ok) throw new Error('Failed to fetch wishlist');
      const data = await response.json();
      setWishlist(data);
    } catch (error) {
      console.error(error);
    }
  };

  const handleCollectionAdded = (newCollection) => {
    setCollections([...collections, newCollection]);
  };

  const handleSkinAdded = () => {
    fetchAllSkins();
  };

  const handleDeleteCollection = async (id) => {
    if (window.confirm('Are you sure you want to delete this collection?')) {
      await fetch(`http://localhost:5000/api/collections/${id}`, { method: 'DELETE' });
      fetchCollections();
      fetchAllSkins();
    }
  };

  const handleDeleteSkin = async (id) => {
    if (window.confirm('Are you sure you want to delete this skin?')) {
      await fetch(`http://localhost:5000/api/skins/${id}`, { method: 'DELETE' });
      fetchAllSkins();
    }
  };
  
  const handleUpdate = async (item) => {
    const { type, data } = item;
    const url = type === 'collection' ? `http://localhost:5000/api/collections/${data._id}` : `http://localhost:5000/api/skins/${data._id}`;
    
    await fetch(url, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    
    fetchCollections();
    fetchAllSkins();
    setEditingItem(null);
  };
  
  const handleLoginSuccess = (data) => {
    localStorage.setItem('token', data.token);
    localStorage.setItem('user', JSON.stringify(data.user));
    setCurrentUser(data.user);
    setView('main');
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setCurrentUser(null);
    setView('main');
  };
  
  const handleFavorite = async (skinId) => {
    try {
      const response = await fetch('http://localhost:5000/api/wishlist', { method: 'POST', headers: getAuthHeaders(), body: JSON.stringify({ skinId }) });
      if (!response.ok) {
        const errorData = await response.json();
        // We can still alert on an error
        alert(errorData.message || 'Failed to add to wishlist');
      } else {
        // On success, just fetch the new list. No more alert!
        fetchWishlist();
      }
    } catch (error) { console.error('Favorite error:', error); }
  };

  const handleRemoveFromWishlist = async (wishlistItemId) => {
    try {
      await fetch(`http://localhost:5000/api/wishlist/${wishlistItemId}`, { method: 'DELETE', headers: getAuthHeaders() });
      fetchWishlist();
    } catch (error) { console.error('Remove from wishlist error:', error); }
  };

  // Filter collections by search term
  const filteredCollections = collections.filter(collection =>
    collection.name.toLowerCase().includes(collectionSearchTerm.toLowerCase())
  );

  // First, filter by selected collection
  const collectionFilteredSkins = selectedCollection 
    ? skins.filter((skin) => skin.collectionId && skin.collectionId._id === selectedCollection._id) 
    : skins;

  // Then, filter by the search term
  const filteredSkins = collectionFilteredSkins.filter(skin => 
    skin.name.toLowerCase().includes(skinSearchTerm.toLowerCase())
  );

  const isAdmin = currentUser && currentUser.role === 'Admin';
  
  const renderMainContent = () => (
    <div className="main-content">
      <div className="list-container">
        <div className="list-header">
          <h2>Collections</h2>
          <input 
            type="text"
            placeholder="Search collections..."
            value={collectionSearchTerm}
            onChange={(e) => setCollectionSearchTerm(e.target.value)}
            style={{ padding: '0.5rem', borderRadius: '6px', border: '1px solid #ccc' }}
          />
        </div>
        <CollectionList collections={filteredCollections} onCollectionSelect={(coll) => { setSelectedCollection(coll); setSelectedSkin(null); }} selectedCollection={selectedCollection} onEdit={(item) => setEditingItem({ type: 'collection', data: item })} onDelete={handleDeleteCollection} isAdmin={isAdmin} />
        {isAdmin && <AddCollectionForm onCollectionAdded={handleCollectionAdded} />}
      </div>
      <div className="list-container">
        <div className="list-header">
          <h2>Skins</h2>
          <input 
            type="text"
            placeholder="Search skins..."
            value={skinSearchTerm}
            onChange={(e) => setSkinSearchTerm(e.target.value)}
            style={{ padding: '0.5rem', borderRadius: '6px', border: '1px solid #ccc' }}
          />
        </div>
        <SkinsList skins={filteredSkins} onSkinSelect={setSelectedSkin} selectedSkin={selectedSkin} onEdit={(item) => setEditingItem({ type: 'skin', data: item })} onDelete={handleDeleteSkin} isAdmin={isAdmin} currentUser={currentUser} onFavorite={handleFavorite} wishlist={wishlist} />
        {isAdmin && <AddSkinForm collections={collections} onSkinAdded={handleSkinAdded} />}
      </div>
      <div>
        {selectedSkin && 
          <div className="details-container">
            <SkinDetails skin={selectedSkin} />
          </div>
        }
      </div>
    </div>
  );

  return (
    <div className="app-container">
      <header className="app-header">
        <h1 onClick={() => setView('main')}>CS Skins Library</h1>
        <nav className="header-nav">
          {currentUser ? (
            <>
              <button onClick={() => setView(view === 'wishlist' ? 'main' : 'wishlist')} className="btn-secondary">
                {view === 'wishlist' ? 'Back to Library' : 'My Wishlist'}
              </button>
              <span>Welcome, <strong>{currentUser.email}</strong> ({currentUser.role})</span>
              <button onClick={handleLogout}>Logout</button>
            </>
          ) : (
            <>
              <button onClick={() => setView('login')} className="btn-primary">Login</button>
              <button onClick={() => setView('register')}>Register</button>
            </>
          )}
        </nav>
      </header>

      <main>
        {view === 'main' && renderMainContent()}
        {view === 'login' && <LoginPage onLoginSuccess={handleLoginSuccess} onSwitchToRegister={() => setView('register')} />}
        {view === 'register' && <RegisterPage onSwitchToLogin={() => setView('login')} />}
        {view === 'wishlist' && <Wishlist items={wishlist} onRemove={handleRemoveFromWishlist} />}
      </main>

      {editingItem && <EditModal item={editingItem} onClose={() => setEditingItem(null)} onUpdate={handleUpdate} collections={collections} />}
    </div>
  );
}

export default App;

