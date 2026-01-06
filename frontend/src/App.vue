<template>
  <div>
    <h1>Kullanıcı Yönetimi</h1>

    <input v-model="name" placeholder="İsim" />
    <input v-model="email" placeholder="Email" />
    <button @click="addUser">Ekle</button>

    <hr />

    <ul>
<li v-for="user in users" :key="user._id">
  {{ user.name }} - {{ user.email }}
  <button @click="deleteUser(user._id)">Sil</button>
</li>

    </ul>
  </div>
</template>

<script>
import api from "./services/api";

export default {
  data() {
    return {
      users: [],
      name: "",
      email: ""
    };
  },
  async created() {
    this.loadUsers();
  },
  methods: {
    async loadUsers() {
      const res = await api.get("/users");
      this.users = res.data;
    },

    async deleteUser(id) {
  await api.delete(`/users/${id}`);
  this.loadUsers();
}
,
    async addUser() {
      if (!this.name || !this.email) return;

      await api.post("/users", {
        name: this.name,
        email: this.email
      });

      this.name = "";
      this.email = "";
      this.loadUsers();

      
    }
  }
};
</script>
