export default function FoodDetailsModal({ item, onClose, onAddToCart }) {
  if (!item) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content glass-panel" onClick={(e) => e.stopPropagation()}>
        <button className="close-btn" onClick={onClose}>×</button>
        <img className="modal-image" src={item.image} alt={item.name} />
        <div className="modal-info">
          <h2>{item.name}</h2>
          <div className="price">{item.price}€</div>
          <p>{item.longDesc}</p>
          <button 
            className="btn btn-solid" 
            onClick={() => {
              onAddToCart(item);
              onClose();
            }}
          >
            Ajouter au Panier
          </button>
        </div>
      </div>
    </div>
  );
}
