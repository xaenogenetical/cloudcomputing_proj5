import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import CreateListing from "./pages/CreateListing";
import Listings from "./pages/Listings";
import ListingDetail from "./pages/ListingDetail";

export default function App() {
	return (
		<BrowserRouter>
         <Navbar />
			<Routes>
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/create" element={<CreateListing />} />
            <Route path="/listings/:id" element={<Listings />} />
            <Route path="/listing/:id" element={<ListingDetail />} />
        </Routes>
		</BrowserRouter>
	);
}
