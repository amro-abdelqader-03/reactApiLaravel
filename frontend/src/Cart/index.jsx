import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { clearCart } from "../Slices/CartSlice";
import RenderCartItems from "./RenderCartItems";

export default function Cart() {
    const cart = useSelector((state) => state.cart.cart);
    const dispatch = useDispatch();
    const totalItems = cart.reduce(
        (total, item) => total + (Number(item.quantity) || 1),
        0,
    );
    const total = cart.reduce(
        (sum, item) =>
            sum + (Number(item.price) || 0) * (Number(item.quantity) || 1),
        0,
    );

    return (
        <main
            style={{
                maxWidth: 900,
                width: "100%",
                margin: "2rem auto",
                padding: "1rem",
            }}
        >
            <Link to="/">Continue shopping</Link>
            <h1>Your Cart</h1>

            {cart.length === 0 ? (
                <p>Your cart is empty.</p>
            ) : (
                <>
                    <p>
                        {totalItems} {totalItems === 1 ? "item" : "items"} in cart
                    </p>
                    <RenderCartItems />
                    <h2>Total: ${total.toFixed(2)}</h2>
                    <button type="button" onClick={() => dispatch(clearCart())}>
                        Clear cart
                    </button>
                </>
            )}
        </main>
    );
}
