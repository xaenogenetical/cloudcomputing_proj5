import { useEffect, useState } from "react";
import axios from "axios";

const API = "http://localhost:5000";

export default function CreateListing() {
    const [categories, setCategories] = useState([]);
    const [categoryId, setCategoryId] = useState("");
    const [attributes, setAttributes] = useState([]);

    const [form, setForm] = useState({
        title: "",
        price: "",
        description: "",
        city: "",
        phone: ""
    });

    // load categories
    useEffect(() => {
        axios.get(`${API}/public/categories`)
            .then(res => setCategories(res.data))
            .catch(err => console.error(err));
    }, []);

    // load attributes when category changes
    useEffect(() => {
        if (!categoryId) return;

        axios.get(`${API}/categories/${categoryId}/attributes`)
            .then(res => {
                const attrs = res.data.map(a => ({
                    attribute_id: a.id,
                    name: a.name,
                    value: ""
                }));
                setAttributes(attrs);
            })
            .catch(err => console.error(err));
    }, [categoryId]);

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleAttrChange = (index, value) => {
        const updated = [...attributes];
        updated[index].value = value;
        setAttributes(updated);
    };

    const submit = async () => {
        try {
            const token = localStorage.getItem("token");

            if (!token) {
                alert("You must be logged in");
                return;
            }

            const payload = {
                ...form,
                category_id: categoryId,
                attributes: attributes.map(a => ({
                    attribute_id: a.attribute_id,
                    value: a.value
                }))
            };

            await axios.post(`${API}/listings`, payload, {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            });

            alert("Listing created!");
        } catch (err) {
            console.error(err);
            alert("Failed to create listing");
        }
    };

    return (
        <div style={{ padding: 20 }}>
            <h1>Create Listing</h1>

            <input name="title" placeholder="Title" onChange={handleChange} />
            <input name="price" placeholder="Price" onChange={handleChange} />
            <input name="city" placeholder="City" onChange={handleChange} />
            <input name="phone" placeholder="Phone" onChange={handleChange} />

            <textarea
                name="description"
                placeholder="Description"
                onChange={handleChange}
            />

            <br />

            <select onChange={(e) => setCategoryId(e.target.value)}>
                <option value="">Select Category</option>
                {categories.map(c => (
                    <option key={c.id} value={c.id}>
                        {c.name}
                    </option>
                ))}
            </select>

            <div>
                {attributes.map((attr, i) => (
                    <div key={attr.attribute_id}>
                        <label>{attr.name}</label>
                        <input
                            value={attr.value}
                            onChange={(e) => handleAttrChange(i, e.target.value)}
                        />
                    </div>
                ))}
            </div>

            <button onClick={submit}>
                Submit Listing
            </button>
        </div>
    );
}