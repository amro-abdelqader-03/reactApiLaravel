import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import axios from "axios";
import ProductCard from "../components/Product_cart";

function Home() {
    const [products, setProducts] = useState([]);
    const cart = useSelector((state) => state.cart.cart);
    const cartItemsCount = cart.reduce(
        (total, item) => total + (Number(item.quantity) || 1),
        0,
    );

    useEffect(() => {
        axios.get("http://localhost:8000/api/products")
            .then(response => {
                setProducts(response.data.data);
            })
            .catch(error => {
                console.error("Error fetching products:", error);
            });
    }, []);

    return (
        <div className="container">
            <header style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <h1>Products</h1>
                <Link to="/cart">View cart ({cartItemsCount})</Link>
            </header>
            <div className="row">
                {products.map(product => (
                    <div className="col-md-4" key={product.id}>
                        <ProductCard dataObj={product} />
                    </div>
                ))}
            </div>
        </div>
    );
}

export default Home;
