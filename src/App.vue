<template>
  <nav class="nav">
    <router-link to="/products">Products</router-link>
    <router-link to="/cart">Cart</router-link>
  </nav>

  <router-view />
</template>

<style>
.nav {
  display: flex;
  gap: 20px;
  padding: 15px;
  background: #333;
}
.nav a {
  color: white;
  text-decoration: none;
}
</style>
