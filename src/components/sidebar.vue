<template>
  <nav class="sidebar">
    <h2>Clinic Navigation</h2>
    <ul>
      <li><router-link to="/checkin">Check-In</router-link></li>
      <li><router-link to="/myprofile">My Profile</router-link></li>
      <li><router-link to="/help">Help</router-link></li>
    </ul>
  </nav>
</template>

<script>
export default {
  name: 'Sidebar'
}
</script>

<style scoped>
.sidebar {
  width: 200px;
  background-color: #f4f4f4;
  padding: 20px;
  height: 100vh;
  position: fixed;
  left: 0;
  top: 0;
}

.sidebar h2 {
  margin-bottom: 20px;
  color: #333;
}

.sidebar ul {
  list-style: none;
  padding: 0;
}

.sidebar li {
  margin-bottom: 10px;
}

.sidebar a {
  text-decoration: none;
  color: #007bff;
  padding: 8px 12px;
  display: block;
  border-radius: 4px;
  transition: background-color 0.3s;
}

.sidebar a:hover,
.sidebar a.router-link-active {
  background-color: #007bff;
  color: white;
}
</style>