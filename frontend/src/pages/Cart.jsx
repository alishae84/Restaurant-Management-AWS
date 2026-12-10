
import { useEffect, useState } from "react";
import {
  getCart,
  updateQuantity,
  removeItem,
  clearCart,
} from "../services/cartAPI";
import "./Cart.css";

function Cart() {
  const [cart, setCart] = useState(null);

  const token = localStorage.getItem("token");

  useEffect(() => {
    let active = true;

    const loadCart = async () => {
      try {
        const data = await getCart(token);

        if (active) {
          setCart(data);
        }
      } catch (error) {
        console.log(error);
      }
    };

    loadCart();

    return () => {
      active = false;
    };
  }, [token]);

  const fetchCart = async () => {
    try {
      const data = await getCart(token);
      setCart(data);
    } catch (error) {
      console.log(error);
    }
  };

  const handleUpdate = async (menuItemId, quantity) => {
    if (quantity < 1) return;

    try {
      await updateQuantity(
        {
          menuItemId,
          quantity,
        },
        token
      );

      fetchCart();
    } catch (error) {
      console.log(error);
    }
  };

  const handleRemove = async (menuItemId) => {
    try {
      await removeItem(menuItemId, token);

      fetchCart();
    } catch (error) {
      console.log(error);
    }
  };

  const handleClear = async () => {
    try {
      await clearCart(token);

      fetchCart();
    } catch (error) {
      console.log(error);
    }
  };

  if (!cart) {
    return <h2 className="cart-loading">Loading...</h2>;
  }

  return (
    <div className="cart-page">
      <h1>My Cart</h1>

      {cart.items.length === 0 ? (
        <div className="empty-cart">
          <h3>Cart is Empty</h3>
          <p>Add some delicious items from the menu!</p>
        </div>
      ) : (
        <>
          <div className="cart-container">
            {cart.items.map((item) => (
              <div className="cart-item" key={item.menuItem._id}>
                {/* FOOD IMAGE */}
                <img
                  src={`/images/${item.menuItem.image}`}
                  alt={item.menuItem.name}
                  className="cart-item-image"
                />

                {/* ITEM DETAILS */}
                <div className="cart-item-details">
                  <h3>{item.menuItem.name}</h3>

                  <p className="cart-price">
                    Rs. {item.menuItem.price}
                  </p>

                  <p>Quantity: {item.quantity}</p>

                  <div className="quantity-controls">
                    <button
                      onClick={() =>
                        handleUpdate(
                          item.menuItem._id,
                          item.quantity - 1
                        )
                      }
                      disabled={item.quantity <= 1}
                    >
                      −
                    </button>

                    <span>{item.quantity}</span>

                    <button
                      onClick={() =>
                        handleUpdate(
                          item.menuItem._id,
                          item.quantity + 1
                        )
                      }
                    >
                      +
                    </button>
                  </div>

                  <button
                    className="remove-button"
                    onClick={() =>
                      handleRemove(item.menuItem._id)
                    }
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))}
          </div>

          <button
            className="clear-cart-button"
            onClick={handleClear}
          >
            Clear Cart
          </button>
        </>
      )}
    </div>
  );
}

export default Cart;
