from fastapi import FastAPI
from pydantic import BaseModel
from typing import List

app = FastAPI(title="Premium Commerce API")

products = [
    {
        "id": 1,
        "name": "Luxe Street Jacket",
        "brand": "Aurelia Studio",
        "price": 3499,
        "old_price": 4999,
        "image": "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab"
    },
    {
        "id": 2,
        "name": "Minimal Leather Tote",
        "brand": "Noir Atelier",
        "price": 2899,
        "old_price": 3699,
        "image": "https://images.unsplash.com/photo-1542291026-7eec264c27ff"
    }
]

cart = []

class CartItem(BaseModel):
    user_id: int
    product_id: int
    quantity: int

@app.get("/")
def root():
    return {"message": "Premium Commerce API running"}

@app.get("/products")
def get_products():
    return products

@app.get("/products/{product_id}")
def get_product(product_id: int):
    for product in products:
        if product["id"] == product_id:
            return product
    return {"error": "Product not found"}

@app.post("/cart")
def add_to_cart(item: CartItem):
    cart.append(item.dict())
    return {"message": "Added to cart", "cart": cart}

@app.get("/cart/{user_id}")
def get_cart(user_id: int):
    return [item for item in cart if item["user_id"] == user_id]