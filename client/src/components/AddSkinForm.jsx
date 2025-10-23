import { useState, useEffect } from 'react';

function AddSkinForm({ collections, onSkinAdded }) {
  const [name, setName] = useState('');
  const [weapon, setWeapon] = useState('');
  const [rarity, setRarity] = useState('Consumer');
  const [collectionId, setCollectionId] = useState('');

  useEffect(() => {
    if (collections.length > 0) {
      setCollectionId(collections[0]._id);
    }
  }, [collections]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name || !weapon || !collectionId) {
      alert('Please fill out all fields.');
      return;
    }
    const newSkin = { name, weapon, rarity, collectionId };
    const response = await fetch('http://localhost:5000/api/skins', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(newSkin),
    });
    if (response.ok) {
      onSkinAdded(await response.json());
      setName('');
      setWeapon('');
      setRarity('Consumer');
    } else {
      alert('Failed to add skin');
    }
  };

  return (
    <div className="form-container">
      <h3>Add New Skin</h3>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Name</label>
          <input type="text" value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g., Redline" />
        </div>
        <div className="form-group">
          <label>Weapon</label>
          <input type="text" value={weapon} onChange={(e) => setWeapon(e.target.value)} placeholder="e.g., AK-47" />
        </div>
        <div className="form-group">
          <label>Rarity</label>
          <select value={rarity} onChange={(e) => setRarity(e.target.value)}>
            <option>Consumer</option>
            <option>Industrial</option>
            <option>Mil-Spec</option>
            <option>Restricted</option>
            <option>Classified</option>
            <option>Covert</option>
            <option>Contraband</option>
          </select>
        </div>
        <div className="form-group">
          <label>Collection</label>
          <select value={collectionId} onChange={(e) => setCollectionId(e.target.value)}>
            {collections.map((c) => (
              <option key={c._id} value={c._id}>
                {c.name}
              </option>
            ))}
          </select>
        </div>
        <button type="submit" className="btn-primary">Add Skin</button>
      </form>
    </div>
  );
}

export default AddSkinForm;

