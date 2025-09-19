import React, { useState } from "react";
import "./App.css";

function App() {
  // Liste de plantes disponibles
  const products = [
    { id: 1, name: "Monstera", price: 25, image: "🌿" },
    { id: 2, name: "Ficus lyrata", price: 30, image: "🌱" },
    { id: 3, name: "Pilea", price: 20, image: "🪴" },
    { id: 4, name: "Yucca", price: 35, image: "🌵" },
    { id: 5, name: "Palmier Areca", price: 28, image: "🌴" },
    { id: 6, name: "Aloe Vera", price: 18, image: "🌵" },
  ];

  // Panier
  const [cart, setCart] = useState([]);

  // Ajouter une plante au panier
  const addToCart = (product) => {
    if (!cart.find((item) => item.id === product.id)) {
      setCart([...cart, { ...product, quantity: 1 }]);
    }
  };

  // Augmenter quantité
  const increaseQuantity = (id) => {
    setCart(
      cart.map((item) =>
        item.id === id ? { ...item, quantity: item.quantity + 1 } : item
      )
    );
  };

  // Diminuer quantité
  const decreaseQuantity = (id) => {
    setCart(
      cart.map((item) =>
        item.id === id && item.quantity > 1
          ? { ...item, quantity: item.quantity - 1 }
          : item
      )
    );
  };

  // Supprimer du panier
  const removeFromCart = (id) => {
    setCart(cart.filter((item) => item.id !== id));
  };

  // Calcul du total
  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <div className="App">
      <h1>🌱 Plant Shop</h1>
      <h2>Boutique de plantes d’intérieur</h2>

      {/* Produits */}
      <div className="products">
        {products.map((product) => (
          <div key={product.id} className="product-card">
            <span className="emoji">{product.image}</span>
            <h3>{product.name}</h3>
            <p>{product.price} €</p>
            <button onClick={() => addToCart(product)}>Ajouter au panier</button>
          </div>
        ))}
      </div>

      {/* Panier */}
      <h2>🛒 Panier</h2>
      {cart.length === 0 ? (
        <p>Votre panier est vide.</p>
      ) : (
        <div>
          {cart.map((item) => (
            <div key={item.id} className="cart-item">
              <span>{item.image} {item.name}</span>
              <p>Prix: {item.price} €</p>
              <p>Quantité: {item.quantity}</p>
              <button onClick={() => increaseQuantity(item.id)}>+</button>
              <button onClick={() => decreaseQuantity(item.id)}>-</button>
              <button onClick={() => removeFromCart(item.id)}>Supprimer</button>
            </div>
          ))}
          <h3>Total: {total} €</h3>
          <button disabled>Payer (bientôt)</button>
        </div>
      )}
    </div>
  );
}

export default App;
