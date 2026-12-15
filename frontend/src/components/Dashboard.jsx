import { useState, useEffect } from "react";
import { Button, Table } from "react-bootstrap";
import "bootstrap/dist/css/bootstrap.min.css";
import { Link } from "react-router-dom";
import axios from "axios";

function Dashboard() {

    let [products, setProducts] = useState([]);
    // fetching data from the backend API
    async function fetchData() {
        try {
            const response = await axios.get("http://127.0.0.1:8000/api/products");
            setProducts(response.data.data);
        } catch (error) {
            console.error("Error fetching data:", error);
        }
    }

    useEffect(() => {
        fetchData();
    }, []);

    // Function to delete from the backend API
    async function deleted(id) {
        try {
            await axios.delete(`http://127.0.0.1:8000/api/products/
                ${id}`);
            // Remove the deleted item from the local state
            setProducts(products.filter(item => item.id !== id));
        } catch (error) {
            console.error("Error deleting data:", error);
        }
    }

    return (
        <div style={{ margin: "2rem" }}>
            <h1 className="text-center mb-4">Product Management</h1>
            <Table striped bordered hover responsive className="shadow-sm">
                <thead className="thead-dark">
                    <tr>
                        <th>Name</th>
                        <th>Price</th>
                        <th>Description</th>
                        <th>Stock</th>
                        <th>Image</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {products.length > 0 ? (
                        products.map((item) => (
                            <tr key={item.id}>
                                <td>{item.name}</td>
                                <td>${item.price.toFixed(2) || 0}</td>
                                <td>{item.description || "N/A"}</td>
                                <td>{item.stock || 0}</td>
                                <td>
                                    <img src={item.image} alt={item.name} style={{ width: "100px", height: "auto" }} />
                                </td>
                                <td>
                                    <Link to={`/edit/${item.id}`}>
                                        <Button variant="info" className="me-2">
                                            Update
                                        </Button>
                                    </Link>

                                    <Button
                                        onClick={() => deleted(item.id)}
                                        variant="danger"
                                    >
                                        Delete
                                    </Button>
                                </td>
                            </tr>
                        ))
                    ) : (
                        <tr>
                            <td colSpan="6" className="text-center">
                                No products found.
                            </td>
                        </tr>
                    )}
                </tbody>
            </Table>
            <div className="d-grid gap-2 mt-4">
                <Link to="/create">
                    <Button variant="success" size="lg">
                        Create New Product
                    </Button>
                </Link>
            </div>
        </div>
    );
}

export default Dashboard;