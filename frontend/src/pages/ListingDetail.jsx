import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { get } from "../api/backendClient";

export default function ListingDetail() {
    const { id } = useParams();
    const [listing, setListing] = useState(null);

    useEffect(() => {
        get(`/public/listings/${id}`).then(setListing);
    }, [id]);

    if (!listing) return <div>Loading...</div>;

    return (
        <div>
            <h1>{listing.title}</h1>
            <p>{listing.description}</p>
            <p>{listing.price}</p>
            <p>{listing.city}</p>

            <h3>Attributes</h3>
            {listing.attributes &&
                Object.entries(listing.attributes).map(([k, v]) => (
                    <p key={k}>{k}: {v}</p>
                ))
            }
        </div>
    );
}