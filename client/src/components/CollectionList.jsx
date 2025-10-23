function CollectionList({ collections, onCollectionSelect, selectedCollection, onEdit, onDelete, isAdmin }) {
  
  const handleEditClick = (e, collection) => {
    e.stopPropagation();
    onEdit(collection);
  };

  const handleDeleteClick = (e, id) => {
    e.stopPropagation();
    onDelete(id);
  };

  return (
    <ul className="list-ul">
      {collections.map((collection) => (
        <li
          key={collection._id}
          className={`list-item ${selectedCollection?._id === collection._id ? 'selected' : ''}`}
          onClick={() => onCollectionSelect(collection)}
        >
          <span>{collection.name}</span>
          {isAdmin && (
            <div className="list-item-buttons">
              <button onClick={(e) => handleEditClick(e, collection)} className="btn-warning">Edit</button>
              <button onClick={(e) => handleDeleteClick(e, collection._id)} className="btn-danger">Delete</button>
            </div>
          )}
        </li>
      ))}
    </ul>
  );
}

export default CollectionList;

