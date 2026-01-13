<template>
  <div class="container">
    <h2>🛍 Products</h2>

    <div
      class="product"
      v-for="product in products"
      :key="product.id"
    >
      <div>
        <h4>{{ product.name }}</h4>
        <p>₹{{ product.price }}</p>
      </div>

      <button @click="addToCart(product.id)">
        Add to Cart
      </button>
    </div>
  </div>
</template>

<script>
import axios from "axios";

export default {
  data() {
    return {
      products: []
    };
  },

  mounted() {
    this.loadProducts();
  },

  methods: {
    async loadProducts() {
      const res = await axios.get(
        "http://127.0.0.1:8000/api/products"
      );
      this.products = res.data;
    },

    async addToCart(productId) {
      await axios.post(
        "http://127.0.0.1:8000/api/add-to-cart",
        {
          id: productId,
          qty: 1
        }
      );

      alert("✅ Added to cart");
    }
  }
};
</script>

<style scoped>
.container {
  max-width: 500px;
  margin: auto;
  color:black;
}
.product {
  display: flex;
  justify-content: space-between;
  padding: 12px;
  background: #f2f2f2;
  margin-bottom: 10px;
  border-radius: 6px;
}
h2{
    color: white;
}
button {
  background: #28a745;
  color: white;
  border: none;
  padding: 6px 12px;
  border-radius: 4px;
}
</style>
