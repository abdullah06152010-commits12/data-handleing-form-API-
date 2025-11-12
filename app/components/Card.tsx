"use client";

import React from "react";
import Image from "next/image";  

export type Product = {
  id: string;
  name: string;
  price: string;
  image?: string;
};

function isValidUrl(urlString: string) {
  try {
    new URL(urlString);
    return true;
  } catch (e) {
    return false;
  }
}

export default function Card({ product }: { product: Product }) {
  return (
    <article style={{
      border: "1px solid #3b7cffff",
      borderRadius: 8,
      padding: 12,
      background: "white",
      boxShadow: "0 1px 2px rgba(0,0,0,0.03)",
      display: "flex",
      flexDirection: "column",
      gap: 8
    }}>
      {product.image && isValidUrl(product.image) && (
        <div style={{ width: "100%", height: 140, position: "relative", borderRadius: 6, overflow: "hidden" }}>
          <Image
            src={product.image}
            alt={product.name}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            style={{ objectFit: "cover" }}
          />
        </div>
      )}

      <div style={{ flex: 1 }}>
        <h3 style={{ margin: "0 0 6px 0", fontSize: 16, color: "black" }}>{product.name}</h3>
      </div>

      {product.price && (
        <div style={{ marginTop: 8, fontWeight: 600, color: "black"}}>${product.price}</div>
      )}
    </article>
  );
}
