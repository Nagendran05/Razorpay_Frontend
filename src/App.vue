<template>
  <button @click="payNow">Buy Now</button>
</template>

<script>
import axios from "axios";

export default {
  methods: {
  async payNow() {
    const res = await axios.post(
      "http://127.0.0.1:8000/api/create-order"
    );

    const options = {
      key: res.data.key,
      amount: res.data.amount,
      currency: "INR",
      name: "Demo",
      description: "Payment Process",
      order_id: res.data.order_id,

      // 2️⃣ Payment success handler
      handler: async function (response) {

        // 3️⃣ Verify payment & save DB
        await axios.post(
          "http://127.0.0.1:8000/api/verify-payments",
          {
            order_id: response.razorpay_order_id,
            payment_id: response.razorpay_payment_id,
            signature: response.razorpay_signature
          }
        );

        alert("✅ Payment Success & Saved in DB");
      }
    };

    // 4️⃣ Open Razorpay popup
    const rzp = new window.Razorpay(options);
    rzp.open();
  }
}

};
</script>
