import { useDispatch } from "react-redux";
import toast from "react-hot-toast";
import { addToCart } from "../Slices/CartSlice";

export default function ProductCard({ dataObj }) {
    const dispatch = useDispatch();
    const name = dataObj.name ?? dataObj.title ?? "Product";

    const handleAddToCart = () => {
        dispatch(addToCart(dataObj));
        toast.success("Item added to cart");
    };

    return (
        <article
            style={{
                width: "15em",
                backgroundColor: "#35D841",
                padding: "1rem",
                borderRadius: 10,
                margin: "1rem auto",
            }}
        >
            <h2>{name}</h2>
            {dataObj.image && (
                <img src={dataObj.image} alt={name} height={200} width={200} />
            )}
            <p>{dataObj.description}</p>
            <p>${(Number(dataObj.price) || 0).toFixed(2)}</p>
            <button type="button" onClick={handleAddToCart}>
                Add to cart
            </button>
        </article>
    );
}
