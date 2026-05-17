export default function MenuCard({ item, onOpenDetails, onAddToCart }) {
  return (
    <div className="menu-card glass-panel animate-fade-in" style={{ animationDelay: '0.4s' }}>
      <div className="card-image-container">
        <img src={item.image} alt={item.name} />
        <div className="card-overlay"></div>
      </div>
      <div className="card-content">
        <div className="card-header">
          <h3 className="card-title">{item.name}</h3>
          <span className="card-price">{item.price}€</span>
        </div>
        <p className="card-desc">{item.shortDesc}</p>
        <div className="card-actions">
          <button className="btn" onClick={() => onOpenDetails(item)}>Détails</button>
          <button className="btn btn-solid" onClick={() => onAddToCart(item)}>Ajouter</button>
        </div>
      </div>
    </div>
  );
}
