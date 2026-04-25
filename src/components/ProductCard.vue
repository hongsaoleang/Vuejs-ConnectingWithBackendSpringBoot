<template>
  <div class="product-card">
    <div class="card-header">
      <span class="category-tag">{{ product.category }}</span>
      <span class="price-tag">${{ product.price.toFixed(2) }}</span>
    </div>

    <div class="card-body">
      <h4>{{ product.name }}</h4>
      <p>{{ product.description }}</p>
    </div>

    <div class="card-footer">
      <div class="stock-info">
        <span class="stock-label">Stock:</span>
        <strong :class="['stock-value', product.quantity > 0 ? 'in-stock' : 'out-stock']">
          {{ product.quantity }}
        </strong>
      </div>
      <div class="actions">
        <button @click="$emit('edit', product.id)" class="btn-edit" title="Edit product">🗑️</button>
        <button @click="$emit('delete', product.id)" class="btn-delete" title="Delete product">
          🗡️
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
defineProps(['product'])
defineEmits(['edit', 'delete'])
</script>

<style scoped>
.product-card {
  background: var(--bg-card);
  border-radius: 12px;
  padding: 1.25rem;
  margin-bottom: 1rem;
  box-shadow: var(--shadow-md);
  border: 1px solid var(--border-color);
  transition: all 0.3s ease;
}

.product-card:hover {
  transform: translateY(-4px);
  box-shadow: var(--shadow-lg);
  border-color: #667eea;
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1rem;
  gap: 0.5rem;
}

.category-tag {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  font-size: 0.75rem;
  padding: 0.375rem 0.75rem;
  border-radius: 20px;
  font-weight: 600;
  text-transform: capitalize;
}

.price-tag {
  font-weight: 700;
  color: var(--primary);
  font-size: 1.1rem;
}

.card-body {
  margin-bottom: 1rem;
}

.card-body h4 {
  margin: 0 0 0.5rem 0;
  color: var(--text-primary);
  font-size: 1.05rem;
  font-weight: 700;
}

.card-body p {
  margin: 0;
  font-size: 0.9rem;
  color: var(--text-secondary);
  line-height: 1.4;
  overflow: hidden;
  text-overflow: ellipsis;
  display: -webkit-box;
  line-clamp: 2;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
}

.card-footer {
  padding-top: 1rem;
  border-top: 1px solid var(--border-color);
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.stock-info {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.stock-label {
  font-size: 0.9rem;
  color: var(--text-secondary);
  font-weight: 500;
}

.stock-value {
  padding: 0.25rem 0.75rem;
  border-radius: 6px;
  font-size: 0.9rem;
  font-weight: 700;
}

.stock-value.in-stock {
  background: rgba(16, 185, 129, 0.15);
  color: #059669;
}

.stock-value.out-stock {
  background: rgba(239, 68, 68, 0.15);
  color: #dc2626;
}

.actions {
  display: flex;
  gap: 0.5rem;
}

.actions button {
  background: none;
  border: none;
  font-size: 1rem;
  cursor: pointer;
  padding: 0.5rem;
  border-radius: 6px;
  transition: all 0.2s ease;
}

.btn-edit {
  background: rgba(99, 102, 241, 0.1);
}

.btn-edit:hover {
  background: rgba(99, 102, 241, 0.2);
  transform: scale(1.1);
}

.btn-delete {
  background: rgba(239, 68, 68, 0.1);
}

.btn-delete:hover {
  background: rgba(239, 68, 68, 0.2);
  transform: scale(1.1);
}
</style>
