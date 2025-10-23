import { useState, useEffect } from 'react';

function EditModal({ item, onClose, onUpdate, collections }) {
  const [formData, setFormData] = useState({});

  useEffect(() => {
    if (item) {
      setFormData(item.data);
    }
  }, [item]);

  if (!item) return null;

  const { type, data } = item;
  const isSkin = type === 'skin';

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onUpdate({ type, data: formData });
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <form onSubmit={handleSubmit}>
          <div className="modal-header">
            <h3>Edit {isSkin ? 'Skin' : 'Collection'}</h3>
            <button type="button" onClick={onClose}>&times;</button>
          </div>
          
          <div className="modal-body">
            <div className="form-group">
              <label>Name</label>
              <input type="text" name="name" value={formData.name || ''} onChange={handleChange} />
            </div>
            {isSkin && (
              <>
                <div className="form-group">
                  <label>Weapon</label>
                  <input type="text" name="weapon" value={formData.weapon || ''} onChange={handleChange} />
                </div>
                <div className="form-group">
                  <label>Rarity</label>
                  <select name="rarity" value={formData.rarity || 'Consumer'} onChange={handleChange}>
                     <option>Consumer</option><option>Industrial</option><option>Mil-Spec</option>
                     <option>Restricted</option><option>Classified</option><option>Covert</option><option>Contraband</option>
                  </select>
                </div>
                 <div className="form-group">
                  <label>Collection</label>
                  <select name="collectionId" value={formData.collectionId?._id || formData.collectionId} onChange={handleChange}>
                    {collections.map(c => <option key={c._id} value={c._id}>{c.name}</option>)}
                  </select>
                </div>
              </>
            )}
          </div>
          
          <div className="modal-footer">
            <button type="button" onClick={onClose} className="btn-secondary">Cancel</button>
            <button type="submit" className="btn-primary">Save Changes</button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default EditModal;

