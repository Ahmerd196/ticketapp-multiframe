import { createRouter, createWebHistory } from 'vue-router'
import Landing from '../views/Landing.vue'
import Login from '../views/Login.vue'
import Signup from '../views/Signup.vue'
import Dashboard from '../views/Dashboard.vue'
import Tickets from '../views/Tickets.vue'
const routes=[{path:'/',component:Landing},{path:'/login',component:Login},{path:'/signup',component:Signup},{path:'/dashboard',component:Dashboard,meta:{requiresAuth:true}},{path:'/tickets',component:Tickets,meta:{requiresAuth:true}}]
const router=createRouter({history:createWebHistory(),routes})
router.beforeEach((to,from,next)=>{ const s=localStorage.getItem('ticketapp_session'); if(to.meta.requiresAuth && !s) next('/login'); else next() })
export default router
