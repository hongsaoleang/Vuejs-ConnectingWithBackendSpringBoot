<template>
  <div class="dashboard-container">
    <nav class="app-nav">
      <div class="brand">
        <div class="logo-icon">📦</div>
        <span>OracleApp</span>
      </div>
      <div class="menu">
        <RouterLink to="/" class="menu-item">
          <span class="icon">🏠</span>
          <span class="text">Home</span>
        </RouterLink>
        <RouterLink to="/inventory" class="menu-item">
          <span class="icon">📋</span>
          <span class="text">Inventory</span>
        </RouterLink>
        <RouterLink to="/add" class="menu-item">
          <span class="icon">➕</span>
          <span class="text">Add Product</span>
        </RouterLink>
      </div>
      <div class="nav-footer">v1.0.0</div>
    </nav>

    <main class="main-content">
      <RouterView v-slot="{ Component }">
        <transition name="fade" mode="out-in">
          <component :is="Component" />
        </transition>
      </RouterView>
    </main>
  </div>
</template>

<style>
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

:root {
  --primary: #42b983;
  --primary-dark: #37a372;
  --secondary: #3b82f6;
  --danger: #ef4444;
  --warning: #f59e0b;
  --success: #10b981;
  --bg-light: #f8fafc;
  --bg-card: #ffffff;
  --text-primary: #0f172a;
  --text-secondary: #64748b;
  --border-color: #e2e8f0;
  --shadow-sm: 0 1px 2px 0 rgba(0, 0, 0, 0.05);
  --shadow-md: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
  --shadow-lg: 0 10px 15px -3px rgba(0, 0, 0, 0.1);
  --shadow-xl: 0 20px 25px -5px rgba(0, 0, 0, 0.1);
}

body {
  margin: 0;
  font-family:
    -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
  background: var(--bg-light);
  color: var(--text-primary);
  line-height: 1.6;
}

.dashboard-container {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
  background: var(--bg-light);
}

/* Desktop Navigation */
@media (min-width: 768px) {
  .dashboard-container {
    flex-direction: row;
  }

  .app-nav {
    width: 280px;
    height: 100vh;
    background: linear-gradient(135deg, #1e293b 0%, #0f172a 100%);
    color: white;
    padding: 2rem 0;
    position: sticky;
    top: 0;
    display: flex;
    flex-direction: column;
    border-right: 1px solid rgba(255, 255, 255, 0.1);
    box-shadow: var(--shadow-lg);
  }

  .brand {
    font-size: 1.4rem;
    font-weight: 800;
    color: var(--primary);
    padding: 0 1.5rem 2rem;
    display: flex;
    align-items: center;
    gap: 0.75rem;
    border-bottom: 1px solid rgba(255, 255, 255, 0.1);
  }

  .logo-icon {
    font-size: 1.8rem;
  }

  .menu {
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
    padding: 1.5rem;
    flex: 1;
  }

  .menu-item {
    display: flex;
    align-items: center;
    gap: 1rem;
    padding: 0.875rem 1rem;
    color: rgba(255, 255, 255, 0.7);
    text-decoration: none;
    border-radius: 8px;
    transition: all 0.3s ease;
    font-weight: 500;
    font-size: 0.95rem;
  }

  .menu-item:hover {
    background: rgba(255, 255, 255, 0.1);
    color: white;
    padding-left: 1.25rem;
  }

  .menu-item.router-link-active {
    background: linear-gradient(135deg, var(--primary) 0%, var(--primary-dark) 100%);
    color: white;
    box-shadow: var(--shadow-md);
  }

  .menu-item .icon {
    font-size: 1.25rem;
    width: 24px;
  }

  .nav-footer {
    padding: 0 1.5rem;
    color: rgba(255, 255, 255, 0.5);
    font-size: 0.75rem;
    font-weight: 600;
    text-transform: uppercase;
    letter-spacing: 0.05em;
  }
}

/* Mobile Navigation */
@media (max-width: 767px) {
  .app-nav {
    position: fixed;
    bottom: 0;
    left: 0;
    width: 100%;
    height: 70px;
    background: white;
    border-top: 2px solid var(--border-color);
    z-index: 1000;
    padding: 0;
    box-shadow: 0 -2px 8px rgba(0, 0, 0, 0.1);
  }

  .brand {
    display: none;
  }

  .nav-footer {
    display: none;
  }

  .menu {
    display: flex;
    justify-content: space-around;
    height: 100%;
    align-items: center;
    gap: 0;
  }

  .menu-item {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 0.25rem;
    padding: 0.5rem;
    color: var(--text-secondary);
    text-decoration: none;
    font-size: 0.7rem;
    flex: 1;
    height: 100%;
    border-radius: 0;
    font-weight: 600;
  }

  .menu-item .icon {
    font-size: 1.5rem;
  }

  .menu-item.router-link-active {
    background: rgba(66, 185, 131, 0.1);
    color: var(--primary);
  }

  .main-content {
    padding-bottom: 90px;
  }
}

.main-content {
  flex: 1;
  padding: 2rem;
  max-width: 1200px;
  margin: 0 auto;
  width: 100%;
  box-sizing: border-box;
}

/* Transitions */
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
<script setup>
import { RouterLink, RouterView } from 'vue-router'
</script>
