import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { get } from "../api/backendClient";

export default function Categories() {
    const { sectionId } = useParams();
    const [categories, setCategories] = useState([]);

    useEffect(() => {
        get(`/public/sections/${sectionId}/categories`)
            .then(setCategories);
    }, [sectionId]);

    return (
        <div>
            <h1>Categories</h1>

            {categories.map(cat => (
                <div key={cat.id}>
                    <h3>{cat.name}</h3>
                    <a href={`/listings/${cat.id}`}>View Listings</a>
                </div>
            ))}
        </div>
    );
}