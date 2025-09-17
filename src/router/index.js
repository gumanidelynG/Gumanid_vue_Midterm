import { createRouter, createWebHistory } from "vue-router";
import Home from '../pages/HomePage.vue'
import About from '../pages/AboutPage.vue'
import ProductList from "../components/ProductList.vue";
import AddProduct from "../components/AddProduct.vue";

const routes = [
  { path: '/', name: 'Home', component: Home },
  { path: '/about', name: 'About', component: About },
  { path: "/products", component: ProductList },
  { path: "/add", component: AddProduct },

];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

export default router;