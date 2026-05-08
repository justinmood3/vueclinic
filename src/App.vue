<script setup>
import Sidebar from './components/sidebar.vue'
</script>

<template>
  <div class="app">
    <Sidebar />
    <main class="main-content">
      <router-view />
    </main>
  </div>
</template>

<style scoped>
.app {
  display: flex;
  min-height: 100vh;
}

.main-content {
  margin-left: 200px;
  padding: 20px;
  flex: 1;
}
</style>
