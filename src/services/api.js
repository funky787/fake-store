const API = "https://fakestoreapi.com/products";

export async function getProducts() {
  const response = await fetch(API);

  if (!response.ok) {
    throw new Error("Ошибка загрузки");
  }

  return response.json();
}

export async function getProduct(id) {
  const response = await fetch(`${API}/${id}`);

  if (!response.ok) {
    throw new Error("Товар не найден");
  }

  return response.json();
}