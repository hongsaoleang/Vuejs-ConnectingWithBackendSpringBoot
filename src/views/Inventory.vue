<template>
  <div class="inventory-container">
    <div class="header-section">
      <div class="header-content">
        <div>
          <h1>📦 Product Inventory</h1>
          <p>Manage your product catalog and stock levels</p>
        </div>
        <button class="btn-add-product" @click="$router.push('/add')">
          <span>➕</span> Add Product
        </button>
      </div>
    </div>

    <div v-if="products.length === 0" class="empty-state">
      <div class="empty-icon">📭</div>
      <h3>No products yet</h3>
      <p>Add your first product to get started</p>
      <button class="btn-empty-add" @click="$router.push('/add')">Add Product</button>
    </div>

    <div v-else class="table-wrapper">
      <table class="products-table">
        <thead>
          <tr>
            <th>Product Name</th>
            <th>Category</th>
            <th>Price</th>
            <th>Stock</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="product in products" :key="product.id" class="table-row">
            <td class="product-name">
              <strong>{{ product.name }}</strong>
            </td>
            <td>
              <span class="category-badge">{{ product.category }}</span>
            </td>
            <td class="price">${{ product.price.toFixed(2) }}</td>
            <td>
              <span :class="['stock-badge', product.quantity > 0 ? 'in-stock' : 'out-stock']">
                {{ product.quantity }}
              </span>
            </td>
            <td class="actions-cell">
              <button
                @click="$router.push(`/edit/${product.id}`)"
                class="btn-action btn-edit"
                title="Edit"
              >
                ✏️
              </button>
              <button @click="deleteItem(product.id)" class="btn-action btn-delete" title="Delete">
                🗑️
              </button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import ProductService from '@/services/ProductService'

const products = ref([])

const load = async () => {
  try {
    products.value = (await ProductService.getAll()).data
  } catch (err) {
    console.error('Failed to load products:', err)
  }
}

const deleteItem = async (id) => {
  if (confirm('Are you sure you want to delete this product?')) {
    try {
      await ProductService.delete(id)
      await load()
    } catch (err) {
      console.error('Failed to delete product:', err)
    }
  }
}

onMounted(load)
</script>

<style scoped>
.inventory-container {
  width: 100%;
}

.header-section {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  padding: 2rem;
  border-radius: 16px;
  margin-bottom: 2rem;
  box-shadow: var(--shadow-lg);
}

.header-content {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 1rem;
}

.header-section h1 {
  margin: 0 0 0.5rem 0;
  font-size: 1.75rem;
  font-weight: 700;
}

.header-section p {
  margin: 0;
  opacity: 0.95;
  font-size: 0.95rem;
}

.btn-add-product {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  background: white;
  color: #667eea;
  border: none;
  padding: 0.875rem 1.5rem;
  border-radius: 8px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  box-shadow: var(--shadow-md);
  white-space: nowrap;
}

.btn-add-product:hover {
  transform: translateY(-2px);
  box-shadow: var(--shadow-lg);
}

.empty-state {
  text-align: center;
  padding: 4rem 2rem;
  background: var(--bg-card);
  border-radius: 16px;
  border: 2px dashed var(--border-color);
}

.empty-icon {
  font-size: 4rem;
  margin-bottom: 1rem;
}

.empty-state h3 {
  margin: 0 0 0.5rem 0;
  color: var(--text-primary);
  font-size: 1.25rem;
}

.empty-state p {
  margin: 0 0 1.5rem 0;
  color: var(--text-secondary);
}

.btn-empty-add {
  background: linear-gradient(135deg, var(--primary) 0%, var(--primary-dark) 100%);
  color: white;
  border: none;
  padding: 0.875rem 1.5rem;
  border-radius: 8px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  box-shadow: var(--shadow-md);
}

.btn-empty-add:hover {
  transform: translateY(-2px);
  box-shadow: var(--shadow-lg);
}

.table-wrapper {
  background: var(--bg-card);
  border-radius: 16px;
  overflow: hidden;
  box-shadow: var(--shadow-lg);
  border: 1px solid var(--border-color);
}

.products-table {
  width: 100%;
  border-collapse: collapse;
}

thead {
  background: linear-gradient(135deg, #f8fafc 0%, #f1f5f9 100%);
  border-bottom: 2px solid var(--border-color);
}

th {
  padding: 1.25rem;
  text-align: left;
  font-weight: 700;
  color: var(--text-primary);
  font-size: 0.9rem;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.table-row {
  border-bottom: 1px solid var(--border-color);
  transition: background 0.2s ease;
}

.table-row:hover {
  background: linear-gradient(90deg, transparent 0%, rgba(66, 185, 131, 0.03) 100%);
}

td {
  padding: 1.25rem;
  color: var(--text-primary);
}

.product-name {
  font-weight: 600;
  color: var(--text-primary);
}

.category-badge {
  display: inline-block;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  padding: 0.375rem 0.75rem;
  border-radius: 20px;
  font-size: 0.8rem;
  font-weight: 600;
}

.price {
  font-weight: 700;
  color: var(--primary);
  font-size: 1.05rem;
}

.stock-badge {
  display: inline-block;
  padding: 0.5rem 0.875rem;
  border-radius: 8px;
  font-weight: 600;
  font-size: 0.85rem;
}

.stock-badge.in-stock {
  background: rgba(16, 185, 129, 0.1);
  color: #059669;
}

.stock-badge.out-stock {
  background: rgba(239, 68, 68, 0.1);
  color: #dc2626;
}

.actions-cell {
  display: flex;
  gap: 0.5rem;
}

.btn-action {
  background: none;
  border: none;
  font-size: 1.1rem;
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

@media (max-width: 768px) {
  .header-content {
    flex-direction: column;
    align-items: flex-start;
  }

  .btn-add-product {
    width: 100%;
    justify-content: center;
  }

  th,
  td {
    padding: 0.875rem;
    font-size: 0.9rem;
  }

  th {
    font-size: 0.8rem;
  }
}

@media (max-width: 480px) {
  .header-section {
    padding: 1.5rem;
    margin-bottom: 1.5rem;
  }

  .header-section h1 {
    font-size: 1.25rem;
  }

  .header-section p {
    display: none;
  }
}
</style>
