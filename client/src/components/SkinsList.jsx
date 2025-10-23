function SkinsList({ skins, onSkinSelect, selectedSkin, onEdit, onDelete, isAdmin, currentUser, onFavorite, wishlist }) {

  const handleEditClick = (e, skin) => {
    e.stopPropagation();
    onEdit(skin);
  };

  const handleDeleteClick = (e, id) => {
    e.stopPropagation();
    onDelete(id);
  };

  const handleFavoriteClick = (e, id) => {
    e.stopPropagation();
    onFavorite(id);
  };
  
  const isFavorited = (skinId) => {
    return wishlist.some(item => item.skinId._id === skinId);
  };
  
  // Helper to get the CSS class for a given rarity
  const getRarityClass = (rarity) => {
    const baseClass = 'rarity';
    const rarityFormatted = rarity.toLowerCase().replace(' ', '-');
    return `${baseClass} rarity-${rarityFormatted}`;
  };

  return (
    <ul className="list-ul">
      {skins.map((skin) => (
        <li
          key={skin._id}
          className={`list-item ${selectedSkin?._id === skin._id ? 'selected' : ''}`}
          onClick={() => onSkinSelect(skin)}
        >
          <div style={{ display: 'flex', alignItems: 'center' }}>
            <span>{skin.name}</span>
            <span className={getRarityClass(skin.rarity)}>{skin.rarity}</span>
          </div>
          <div className="list-item-buttons">
            {currentUser && currentUser.role === 'Member' && (
              isFavorited(skin._id) ? (
                <button className="btn-success" disabled>Added</button>
              ) : (
                <button onClick={(e) => handleFavoriteClick(e, skin._id)} className="btn-primary">Favorite</button>
              )
            )}
            {isAdmin && (
              <>
                <button onClick={(e) => handleEditClick(e, skin)} className="btn-warning">Edit</button>
                <button onClick={(e) => handleDeleteClick(e, skin._id)} className="btn-danger">Delete</button>
              </>
            )}
          </div>
        </li>
      ))}
    </ul>
  );
}

export default SkinsList;

