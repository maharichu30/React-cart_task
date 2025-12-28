function ProductCard({ product, addToCart }) {
  return (
    <div className="border p-4 rounded flex flex-col">
      <img
        src={product.image}
        alt={product.title}
        className="h-40 object-contain mb-2"
      />

      <h2 className="text-sm font-semibold">{product.title}</h2>
      <p className="font-bold mb-2">₹ {product.price}</p>

      <button
        onClick={() => addToCart(product)}
        className="mt-auto py-1 rounded border border-pink-600
          bg-pink-600 text-white
          hover:bg-white hover:text-pink-600
          active:bg-white active:text-pink-600
          transition-all duration-200"
      >
        Add to Cart
      </button>
    </div>
  );
}

export default ProductCard;
