const BASE_URL = "http://localhost:5001";

export async function get(url) {
	const res = await fetch(`${BASE_URL}${url}`);
	return res.json();
}

export async function post(url, data, token = null) {
	const res = await fetch(`${BASE_URL}${url}`, {
		method: "POST",
		headers: {
			"Content-Type": "application/json",
			...(token ? { Authorization: `Bearer ${token}` } : {}),
		},
		body: JSON.stringify(data),
	});
	return res.json();
}
