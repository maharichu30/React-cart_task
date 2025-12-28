function CartModal({ cart, closeCart, removeFromCart }) {
  return (
    <div className="fixed inset-0 bg-black/50 flex justify-center items-center">
      <div className="
          bg-white w-11/12 md:w-2/3 rounded-lg
          border-2 border-pink-500
          shadow-lg shadow-pink-200
          p-4
        "
      >
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-bold text-pink-600">
            Cart Items ({cart.length})
          </h2>

          <button
            onClick={closeCart}
            className="
              text-pink-600 font-bold px-3 py-1
              border border-pink-600 rounded
              hover:bg-pink-50
              active:ring-2 active:ring-pink-400
              transition
            "
          >
            ✕
          </button>
        </div>

    
        {cart.length === 0 && (
          <p className="text-center text-pink-500">
            Your cart is empty
          </p>
        )}

        
        {cart.map((item) => (
          <div
            key={item.id}
            className="
              flex justify-between items-center
              border border-pink-300 rounded
              p-2 mb-2
              hover:shadow-md hover:shadow-pink-200
              transition
            "
          >
            <div>
              <p className="text-sm font-semibold text-pink-700">
                {item.title}
              </p>
              <p className="text-pink-500 font-bold">
                ₹ {item.price}
              </p>
            </div>

            <button
              onClick={() => removeFromCart(item.id)}
              className="bg-pink-600 text-white px-3 py-1 rounded
                hover:bg-white hover:text-pink-600
                border border-pink-600
                active:ring-2 active:ring-pink-400
                transition">Remove</button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default CartModal;
