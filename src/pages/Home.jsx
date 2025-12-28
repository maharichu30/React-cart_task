import { useEffect, useState } from "react";
import ProductCard from "../components/ProductCard";


function Home({ addToCart }) {
const [products, setProducts] = useState([]);


useEffect(() => {
fetch("https://fakestoreapi.com/products")
.then(res => res.json())
.then(data => setProducts(data));
}, []);


return (
<div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 p-4">
{products.map(product => (
<ProductCard
key={product.id}
product={product}
addToCart={addToCart}
/>
))}
</div>
);
}


export default Home;