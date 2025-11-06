import React from "react";
import Card, { Product } from "./components/Card";

const API_URL = "https://6781619085151f714b0a86be.mockapi.io/products";

export default async function Page() {
	// Server-side fetch (Next.js app router). Revalidate every 60 seconds.
	const res = await fetch(API_URL, { next: { revalidate: 60 } });

	if (!res.ok) {
		// Minimal error handling: render a message on failure
		return (
			<main style={{ padding: 24 }}>
				<h1>Products</h1>
				<p>Failed to load products (status: {res.status})</p>
			</main>
		);
	}

	const rawProducts = await res.json();
	
	// Validate and transform the products data
	const products: Product[] = rawProducts.map((p: any) => ({
		id: p.id?.toString() || '',
		name: p.name || 'Untitled Product',
		price: p.price?.toString(),
		description: p.description,
		image: typeof p.image === 'string' ? p.image : undefined
	}));

	return (
		<main style={{ padding: 24 }}>
			<h1 style={{ marginBottom: 12 }}>Products</h1>

			<div style={{
				display: "grid",
				gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
				gap: 16
			}}>
				{products.map((p) => (
					<Card key={p.id} product={p} />
				))}
			</div>
		</main>
	);
}
