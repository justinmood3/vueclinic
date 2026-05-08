import { createRouter, createWebHistory } from 'vue-router'
import CheckIn from '../views/checkin.vue'
import MyProfile from '../views/myprofile.vue'
import Help from '../views/help.vue'

const routes = [
  {
    path: '/',
    redirect: '/checkin'
  },
  {
    path: '/checkin',
    name: 'CheckIn',
    component: CheckIn
  },
  {
    path: '/myprofile',
    name: 'MyProfile',
    component: MyProfile
  },
  {
    path: '/help',
    name: 'Help',
    component: Help
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router
