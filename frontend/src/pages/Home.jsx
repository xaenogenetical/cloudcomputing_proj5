import {useState, useEffect} from "react";
import {get} from "../api/backendClient"
export default function Home() {
	const [sections, setSections] = useState([]);

	useEffect(() => {
		get("/public/sections").then(setSections);
	}, []);

	return (
		<div>
			<h1>Classifieds</h1>
			{sections.map((section) => (
				<div key={section.id}>
					<h2>{section.name}</h2>
					<a href={`/category/${section.id}`}>View Categories</a>
				</div>
			))}
		</div>
	);
}
