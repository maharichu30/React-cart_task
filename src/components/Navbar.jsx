function Navbar({ cartCount, openCart }) {
return (
<nav className="flex justify-between items-center p-4 bg-pink-400 text-white">
<h1 className="text-xl font-bold">SHOPY</h1>
<button onClick={openCart}
  className="bg-white text-pink-600 px-4 py-2 rounded
    border border-pink-600
    hover:bg-pink-50
    active:bg-white
    active:ring-2 active:ring-pink-400
    active:ring-offset-2
    shadow-sm
    transition-all duration-200">Cart ({cartCount})</button>

</nav>
);
}


export default Navbar;