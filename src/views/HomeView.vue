<template>
  <div class="home-container">
    <div class="welcome-section">
      <div class="welcome-card">
        <div class="welcome-icon">🏠</div>
        <h1>Welcome to OracleApp</h1>
        <p>Manage your product inventory with ease and efficiency</p>
        <div class="features">
          <RouterLink to="/inventory">
            <div class="feature-item">
              <span class="feature-icon">📋</span>
              <h3>Inventory Management</h3>
              <p>Keep track of all your products</p>
            </div>
          </RouterLink>
          <RouterLink to="/add">
            <div class="feature-item">
              <span class="feature-icon">➕</span>
              <h3>Add Products</h3>
              <p>Easily add new items to catalog</p>
            </div>
          </RouterLink>
          <div class="feature-item">
            <span class="feature-icon">📝</span>
            <h3>Update Details</h3>
            <p>Edit product information anytime</p>
          </div>
        </div>
        <RouterLink to="/inventory" class="btn-start">View Inventory</RouterLink>
      </div>
    </div>
  </div>
</template>

<script setup>
import { RouterLink } from 'vue-router'
</script>

<style scoped>
.home-container {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: calc(100vh - 100px);
  padding: 2rem 1rem;
}

.welcome-section {
  width: 100%;
  max-width: 800px;
}

.welcome-card {
  background: var(--bg-card);
  border-radius: 20px;
  padding: 3rem 2rem;
  text-align: center;
  box-shadow: var(--shadow-xl);
  border: 1px solid var(--border-color);
}

.welcome-icon {
  font-size: 4rem;
  margin-bottom: 1rem;
  display: block;
}

.welcome-card h1 {
  margin: 0 0 0.75rem 0;
  font-size: 2rem;
  font-weight: 800;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.welcome-card > p {
  margin: 0 0 2rem 0;
  color: var(--text-secondary);
  font-size: 1.1rem;
  line-height: 1.6;
}

.features {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
  gap: 1.5rem;
  margin: 2.5rem 0;
}

.feature-item {
  padding: 1.5rem;
  background: linear-gradient(135deg, rgba(102, 126, 234, 0.05) 0%, rgba(118, 75, 162, 0.05) 100%);
  border-radius: 12px;
  border: 1px solid var(--border-color);
  transition: all 0.3s ease;
}

.feature-item:hover {
  transform: translateY(-4px);
  box-shadow: var(--shadow-md);
  border-color: #667eea;
}

.feature-icon {
  font-size: 2.5rem;
  display: block;
  margin-bottom: 0.5rem;
}

.feature-item h3 {
  margin: 0.5rem 0;
  color: var(--text-primary);
  font-size: 0.95rem;
  font-weight: 700;
}

.feature-item p {
  margin: 0;
  color: var(--text-secondary);
  font-size: 0.85rem;
  line-height: 1.4;
}

.btn-start {
  display: inline-block;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  padding: 1rem 2rem;
  text-decoration: none;
  border-radius: 8px;
  font-weight: 700;
  margin-top: 1rem;
  transition: all 0.3s ease;
  box-shadow: var(--shadow-md);
  text-transform: uppercase;
  letter-spacing: 0.5px;
  font-size: 0.9rem;
}

.btn-start:hover {
  transform: translateY(-2px);
  box-shadow: var(--shadow-lg);
}

@media (max-width: 480px) {
  .welcome-card {
    padding: 2rem 1.5rem;
  }

  .welcome-card h1 {
    font-size: 1.5rem;
  }

  .welcome-card > p {
    font-size: 1rem;
  }

  .features {
    grid-template-columns: 1fr;
    gap: 1rem;
  }
}
</style>
