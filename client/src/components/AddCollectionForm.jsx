import { useState } from 'react';

function AddCollectionForm({ onCollectionAdded }) {
  const [name, setName] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name) {
      alert('Please enter a collection name.');
      return;
    }

    const response = await fetch('http://localhost:5000/api/collections', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name }),
    });

    if (response.ok) {
      const newCollection = await response.json();
      onCollectionAdded(newCollection);
      setName('');
    } else {
      alert('Failed to add collection.');
    }
  };

  return (
    <div className="form-container">
      <h3>Add New Collection</h3>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="collectionName">Collection Name</label>
          <input
            type="text"
            id="collectionName"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g., The Kilowatt Collection"
          />
        </div>
        <button type="submit" className="btn-primary">Add Collection</button>
      </form>
    </div>
  );
}

export default AddCollectionForm;

