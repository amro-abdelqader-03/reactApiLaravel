import { useDispatch, useSelector } from "react-redux";
import { RiDeleteBin6Line } from "react-icons/ri";
import toast from "react-hot-toast";
import {
    decrementQuantity,
    incrementQuantity,
    removeFromCart,
} from "../Slices/CartSlice";

export default function RenderCartItems() {
    const cart = useSelector((state) => state.cart.cart);
    const dispatch = useDispatch();

    return (
        <div>
            {cart.map((item) => {
                const id = item.id ?? item._id;
                const name = item.name ?? item.title ?? "Product";
                const quantity = Number(item.quantity) || 1;
                const price = Number(item.price) || 0;

                return (
                    <article
                        key={id}
                        style={{
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "space-between",
                            gap: "1rem",
                            padding: "1rem 0",
                            borderBottom: "1px solid #ddd",
                        }}
                    >
                        <div>
                            <h2>{name}</h2>
                            {item.image && (
                                <img src={item.image} width={160} alt={name} />
                            )}
                            {item.description && <p>{item.description}</p>}
                            <p>${price.toFixed(2)} each</p>
                        </div>

                        <div>
                            <button
                                type="button"
                                aria-label={`Decrease ${name} quantity`}
                                onClick={() => dispatch(decrementQuantity(id))}
                            >
                                -
                            </button>
                            <span style={{ margin: "0 0.75rem" }}>{quantity}</span>
                            <button
                                type="button"
                                aria-label={`Increase ${name} quantity`}
                                onClick={() => dispatch(incrementQuantity(id))}
                            >
                                +
                            </button>
                            <p>Subtotal: ${(price * quantity).toFixed(2)}</p>
                            <button
                                type="button"
                                aria-label={`Remove ${name} from cart`}
                                onClick={() => {
                                    dispatch(removeFromCart(id));
                                    toast.error("Item removed from cart");
                                }}
                            >
                                <RiDeleteBin6Line size={20} />
                            </button>
                        </div>
                    </article>
                );
            })}
        </div>
    );
}
