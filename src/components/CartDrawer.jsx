export default function CartDrawer({ isOpen, onClose, cartItems, onRemoveFromCart }) {
  const total = cartItems.reduce((sum, item) => sum + item.price, 0);

  return (
    <>
      {isOpen && <div className="cart-overlay" onClick={onClose}></div>}
      <div className={`cart-drawer glass-panel ${isOpen ? 'open' : ''}`}>
        <div className="cart-header">
          <h3>Votre Panier</h3>
          <button className="btn" onClick={onClose} style={{ padding: '5px 12px' }}>Fermer</button>
        </div>
        
        <div className="cart-items">
          {cartItems.length === 0 ? (
            <div className="cart-empty">Votre panier est vide.</div>
          ) : (
            cartItems.map(item => (
              <div key={item.cartId} className="cart-item">
                <img src={item.image} alt={item.name} />
                <div className="cart-item-info">
                  <h4>{item.name}</h4>
                  <div className="cart-item-price">{item.price}€</div>
                </div>
                <button 
                  className="cart-remove-btn" 
                  onClick={() => onRemoveFromCart(item.cartId)}
                  title="Supprimer"
                >
                  ×
                </button>
              </div>
            ))
          )}
        </div>

        <div className="cart-footer">
          <div className="cart-total">
            <span>Total:</span>
            <span>{total.toFixed(2)}€</span>
          </div>
          <button 
            className="btn btn-solid checkout-btn" 
            disabled={cartItems.length === 0}
            onClick={() => alert("Merci pour votre commande ! (Ceci est une simulation)")}
          >
            Passer la commande
          </button>
        </div>
      </div>
    </>
  );
}
