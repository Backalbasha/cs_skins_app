import React from 'react';

const Wishlist = ({ items, onRemove }) => {
  if (!items || items.length === 0) {
    return (
      <div>
        <h3>My Wishlist</h3>
        <p>Your wishlist is empty.</p>
      </div>
    );
  }

  return (
    <div>
      <h3>My Wishlist</h3>
      <ul>
        {items.map(item => (
          <li key={item._id}>
            {item.skinId ? item.skinId.name : 'Skin not found'}
            <button 
              onClick={() => onRemove(item._id)} 
              style={{ marginLeft: '10px', color: 'red' }}
            >
              Remove
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Wishlist;
