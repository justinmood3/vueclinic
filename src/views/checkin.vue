
<template>
    <div class="check-in">
        <h1>Check-In</h1>
        <p>Welcome to the clinic! Please check in for your appointment.</p>
        <form @submit.prevent="checkIn">
            <input v-model="form.name" type="text" placeholder="Fullname" required>
            <input v-model="form.NationalID" type="number" placeholder="National ID" required>
            <input v-model="form.dateOfBirth" type="date" placeholder="Date of Birth" required>
            <input v-model="form.symptoms" type="text" placeholder="Symptoms" required>
            <button type="submit">Check In</button>
        </form>
    </div>
    <div class="queque">
          <table>
            <caption>QUEUE</caption>
            <thead>
              <tr>
                <th>Name</th>
                <th>National ID</th>
                <th>Date of Birth</th>
                <th>Symptoms</th>
                <th>Check-In Time</th>
              </tr>
            </thead>
            <tbody>
              <tr v-if="checkedInPatients.length === 0">
                <td colspan="5">No patients checked in yet</td>
              </tr>
              <tr v-for="patient in checkedInPatients" :key="patient.id">
                <td>{{ patient.name }}</td>
                <td>{{ patient.NationalID }}</td>
                <td>{{ patient.dateOfBirth }}</td>
                <td>{{ patient.symptoms }}</td>
                <td>{{ patient.checkInTime }}</td>
              </tr>
            </tbody>
          </table>
    </div>
</template>
<script setup>
import { ref, onMounted } from "vue";

const form = ref({
  name: "",
  NationalID: "",
  dateOfBirth: "",
  symptoms: "",
});

const checkedInPatients = ref([]);

/* Load saved patients when page opens */
onMounted(() => {
  const saved =
    JSON.parse(localStorage.getItem("checkedInPatients")) || [];

  checkedInPatients.value = saved;
});

/* Save patient */
const checkIn = () => {
  if (
    form.value.name &&
    form.value.NationalID &&
    form.value.dateOfBirth &&
    form.value.symptoms
  ) {
    const patient = {
      id: Date.now(),
      ...form.value,
      checkInTime: new Date().toLocaleTimeString(),
    };

    checkedInPatients.value.push(patient);

    /* Save to localStorage */
    localStorage.setItem(
      "checkedInPatients",
      JSON.stringify(checkedInPatients.value)
    );

    /* Reset form */
    form.value = {
      name: "",
      NationalID: "",
      dateOfBirth: "",
      symptoms: "",
    };

    alert("Patient checked in successfully!");
  } else {
    alert("Please fill in all fields");
  }
};
</script>

<style scoped>
.check-in {
  max-width: 600px;
  margin: 0 auto;
  padding: 20px;
  background: white;
  border-radius: 8px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
  margin-bottom: 30px;
}

.check-in h1 {
  color: #333;
  margin-bottom: 10px;
}

.check-in p {
  color: #666;
  margin-bottom: 20px;
}

.check-in form {
  display: flex;
  flex-direction: column;
  gap: 15px;
}

.check-in input {
  padding: 10px;
  border: 1px solid #ddd;
  border-radius: 4px;
  font-size: 16px;
}

.check-in button {
  padding: 12px;
  background-color: #007bff;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-size: 16px;
  transition: background-color 0.3s;
}

.check-in button:hover {
  background-color: #0056b3;
}

.queque {
  max-width: 1000px;
  margin: 0 auto;
  background: white;
  border-radius: 8px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
  overflow: hidden;
}

.queque table {
  width: 100%;
  border-collapse: collapse;
}

.queque caption {
  font-size: 1.2em;
  font-weight: bold;
  margin-bottom: 10px;
  color: #333;
}

.queque th,
.queque td {
  padding: 12px;
  text-align: left;
  border-bottom: 1px solid #ddd;
}

.queque th {
  background-color: #f8f9fa;
  font-weight: 600;
  color: #333;
}

.queque tr:hover {
  background-color: #f8f9fa;
}
</style>
