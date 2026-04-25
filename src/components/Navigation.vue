<template>
  <nav class="app-nav">
    <div class="brand">📦 <span>OracleApp</span></div>
    
    <div class="menu">
      <RouterLink to="/" class="menu-item">
        <span class="icon">🏠</span>
        <span class="text">Home</span>
      </RouterLink>
      
      <RouterLink to="/inventory" class="nav-item">
        <span class="icon">📋</span>
        <span class="text">Inventory</span>
      </RouterLink>
      
      <RouterLink to="/add" class="nav-item">
        <span class="icon">➕</span>
        <span class="text">New Product</span>
      </RouterLink>
    </div>
  </nav>
</template>

<script setup>
import { RouterLink } from 'vue-router'
</script>

<style scoped>
/* Desktop Styles (Sidebar) */
@media (min-width: 768px) {
  .app-nav {
    width: 260px;
    height: 100vh;
    background: #111827;
    color: white;
    padding: 2rem 1rem;
    position: sticky;
    top: 0;
    display: flex;
    flex-direction: column;
  }
  .brand {
    font-size: 1.5rem;
    font-weight: 800;
    color: #42b983;
    margin-bottom: 2rem;
    padding-left: 1rem;
  }
  .menu {
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
  }
  .nav-item {
    display: flex;
    align-items: center;
    gap: 1rem;
    padding: 0.8rem 1rem;
    color: #9ca3af;
    text-decoration: none;
    border-radius: 8px;
    transition: all 0.3s;
  }
  .nav-item:hover { background: rgba(255,255,255,0.05); color: white; }
}

/* Mobile Styles (Bottom Bar) */
@media (max-width: 767px) {
  .app-nav {
    position: fixed;
    bottom: 0;
    left: 0;
    width: 100%;
    height: 70px;
    background: white;
    border-top: 1px solid #e5e7eb;
    z-index: 1000;
  }
  .brand { display: none; }
  .menu {
    display: flex;
    justify-content: space-around;
    align-items: center;
    height: 100%;
  }
  .nav-item {
    display: flex;
    flex-direction: column;
    align-items: center;
    text-decoration: none;
    color: #6b7280;
    font-size: 0.7rem;
  }
  .icon { font-size: 1.4rem; }
}

/* Shared Active State */
.router-link-active {
  background: #42b983 !important;
  color: white !important;
}
</style>