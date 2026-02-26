import type { Product } from '@/types/product';

const BASE_URL = 'https://fakestoreapi.com';

async function handleResponse<T>(res: Response): Promise<T> {
  if (!res.ok) {
    throw new Error(`API error: ${res.status}`);
  }
  return res.json();
}

export async function getCategories(): Promise<string[]> {
  const res = await fetch(`${BASE_URL}/products/categories`);
  return handleResponse<string[]>(res);
}

export async function getProductsByCategory(category: string): Promise<Product[]> {
  const res = await fetch(
    `${BASE_URL}/products/category/${encodeURIComponent(category)}`
  );
  return handleResponse<Product[]>(res);
}

export async function getAllProducts(): Promise<Product[]> {
  const res = await fetch(`${BASE_URL}/products`);
  return handleResponse<Product[]>(res);
}

export async function getProductById(id: string | number): Promise<Product> {
    console.log("the base url", BASE_URL)
  const res = await fetch(`${BASE_URL}/products/${id}`);

  console.log("the res", res)
  return handleResponse<Product>(res);
}