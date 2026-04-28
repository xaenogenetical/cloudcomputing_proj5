import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { get } from "../api/backendClient";

export default function Listings() {
    const { categoryId } = useParams();
    const [listings, setListings] = useState([]);

    useEffect(() => {
        get(`/public/categories/${categoryId}/listings`)
            .then(setListings);
    }, [categoryId]);

    return (
        <div>
            <h1>Listings</h1>

            {listings.map(item => (
                <div key={item.id}>
                    <h3>{item.title}</h3>
                    <p>{item.price}</p>
                    <a href={`/listing/${item.id}`}>View</a>
                </div>
            ))}
        </div>
    );
}