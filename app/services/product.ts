export async function getProduct() {
  const response = await fetch("https://dummyjson.com/products");

  if (!response.ok) {
    throw new Error("Failed to fetch product data");
  }

  const data = await response.json();

  return data;
}
