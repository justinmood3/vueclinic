<template>
    <div class="help">
        <h1>Help</h1>
        <p>If you have any questions or need assistance, please contact our support team:</p>
        <ul>
            <li>Email: justinmood3@gmail.com</li>
            <li>Phone: +250 723 510 207</li>
        </ul>
    </div>
</template>

<script>
export default {
  name: 'Help'
}
</script>

<style scoped>
.help {
  max-width: 600px;
  margin: 0 auto;
  padding: 20px;
  background: white;
  border-radius: 8px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
}

.help h1 {
  color: #333;
  margin-bottom: 15px;
}

.help p {
  color: #666;
  margin-bottom: 15px;
  line-height: 1.6;
}

.help ul {
  list-style: none;
  padding: 0;
}

.help li {
  padding: 8px 0;
  border-bottom: 1px solid #eee;
}

.help li:last-child {
  border-bottom: none;
}
</style>