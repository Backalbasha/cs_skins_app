function SkinDetails({ skin }) {
  if (!skin) {
    return <h3>Select a skin to see details</h3>;
  }
  return (
    <div className="skin-details">
      <h3>{skin.name}</h3>
      <p><strong>Weapon:</strong> {skin.weapon}</p>
      <p><strong>Rarity:</strong> {skin.rarity}</p>
      <p><strong>Collection:</strong> {skin.collectionId?.name || 'N/A'}</p>
    </div>
  );
}

export default SkinDetails;

