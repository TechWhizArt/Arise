// Empty string = same origin (use a dev proxy), or set your backend URL
export const API_URL = "http://localhost:8080";

export const formatPrice = (n) => `₹${n.toLocaleString("en-IN")}`;

// imageUrl looks like "/images/x.avif" or null.
// If the images live in your frontend's public folder, return url as is.
export const imageSrc = (url) => (url ? `${API_URL}${url}` : null);
