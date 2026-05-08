<template>
  <div class="myprofile">
    <h1>My Profile</h1>

    <p>
      Welcome to your profile page. Here you can view and manage your account information.
    </p>

    <input
      v-model="nationalID"
      placeholder="Enter your National ID"
    />

    <button @click="searchPatient">Search</button>

    <div class="profile-info" v-if="patient">
      <h2>Account Details</h2>
      <p><strong>Name:</strong> {{ patient.name }}</p>
      <p><strong>National ID:</strong> {{ patient.NationalID }}</p>
      <p><strong>Date of Birth:</strong> {{ patient.dateOfBirth }}</p>
      <p><strong>Symptoms:</strong> {{ patient.symptoms }}</p>
      <p><strong>Check-In Time:</strong> {{ patient.checkInTime }}</p>
    </div>

    <p v-if="message" class="message">{{ message }}</p>
  </div>
</template>

<script>
export default {
  data() {
    return {
      nationalID: "",
      patient: null,
      message: ""
    };
  },

  methods: {
    searchPatient() {
      let checkedInPatients =
        JSON.parse(localStorage.getItem("checkedInPatients")) || [];

      const found = checkedInPatients.find(
        (p) => String(p.NationalID) === String(this.nationalID)
      );

      if (found) {
        this.patient = found;   // ✅ FIXED
        this.message = "";
      } else {
        this.patient = null;    // ✅ FIXED
        this.message = "No patient found.";
      }
    }
  }
};
</script>

<style scoped>
.myprofile {
  max-width: 600px;
  margin: 0 auto;
  padding: 20px;
  background: white;
  border-radius: 8px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
}

input {
  width: 100%;
  padding: 10px;
  margin: 10px 0;
}

button {
  padding: 10px 15px;
  background: #007bff;
  color: white;
  border: none;
  cursor: pointer;
}

.profile-info {
  margin-top: 20px;
  padding-top: 15px;
  border-top: 1px solid #eee;
}

.message {
  color: red;
  margin-top: 10px;
}
</style>