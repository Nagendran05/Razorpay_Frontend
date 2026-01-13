<template>
  <div class="container">
    <h2>🛒 Cart</h2>

    <div v-if="cart.items.length === 0">
      Cart is empty
    </div>

    <div
      class="item"
      v-for="item in cart.items"
      :key="item.id">
      <span>
         {{ item.name }} × {{ item.qty }}
      </span>
      <strong>₹{{ item.total }}</strong>
    </div>
    <h3>Total: ₹{{ cart.Total }}</h3>

    <hr />


    <button
      :disabled="cart.items.length === 0"
      @click="payNow"
    >
      Pay Now
    </button>
  </div>
</template>

<script>
import axios from "axios";

export default {
  data() {
    return {
      cart: {
        items: [],
        grand_total: 0
      }
    };
  },

  mounted() {
    this.loadCart();
  },

  methods: {
    async loadCart() {
      const res = await axios.get(
        "http://127.0.0.1:8000/api/cart"
      );
      this.cart = res.data;
    },

    async payNow() {
      const res = await axios.post(
        "http://127.0.0.1:8000/api/create-order"
      );

      const options = {
        key: res.data.key,
        amount: res.data.amount,
        currency: "INR",
        order_id: res.data.order_id,

        handler: async (response) => {
          await axios.post(
            "http://127.0.0.1:8000/api/verify-payment",
            {
              order_id: response.razorpay_order_id,
              payment_id: response.razorpay_payment_id,
              signature: response.razorpay_signature
            }
          );

          alert("✅ Payment Success");
          this.loadCart();
        }
      };

      new window.Razorpay(options).open();
    }
  }
};
</script>

<style scoped>
.container {
  max-width: 500px;
  margin: auto;
}
.item {
  display: flex;
  justify-content: space-between;
  margin-bottom: 10px;
}
button {
  width: 100%;
  padding: 10px;
  background: #007bff;
  color: white;
  border: none;
  border-radius: 6px;
}
button:disabled {
  background: #ccc;
}
</style>
