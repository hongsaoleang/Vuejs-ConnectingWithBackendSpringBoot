<template>
  <div class="form-wrapper">
    <div class="form-card">
      <div class="form-header">
        <h2>➕ Add New Product</h2>
        <p>Fill in the details to add a new product to your inventory</p>
      </div>

      <form @submit.prevent="handleCreate" class="form-body">
        <div class="input-group">
          <label>Product Name *</label>
          <input
            v-model="product.name"
            type="text"
            placeholder="e.g., Wireless Headphones"
            required
          />
        </div>

        <div class="input-group">
          <label>Description</label>
          <textarea
            v-model="product.description"
            placeholder="Add a detailed description..."
          ></textarea>
        </div>

        <div class="grid-row">
          <div class="input-group">
            <label>Price ($) *</label>
            <input
              v-model.number="product.price"
              type="number"
              step="0.01"
              placeholder="0.00"
              required
            />
          </div>
          <div class="input-group">
            <label>Quantity *</label>
            <input
              v-model.number="product.quantity"
              type="number"
              placeholder="0"
              required
            />
          </div>
        </div>

        <div class="input-group">
          <label>Category *</label>
          <input
            v-model="product.category"
            type="text"
            placeholder="e.g., Electronics"
            required
          />
        </div>

        <div class="actions">
          <button type="submit" class="btn-save">Save Product</button>
          <button type="button" @click="$router.push('/inventory')" class="btn-cancel">
            Cancel
          </button>
        </div>
      </form>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import ProductService from '@/services/ProductService'

const router = useRouter()
const product = ref({
  name: '',
  description: '',
  price: 0,
  quantity: 0,
  category: '',
})

const handleCreate = async () => {
  try {
    await ProductService.create(product.value)
    router.push('/inventory')
  } catch (err) {
    alert('Failed to create product.')
    console.error(err)
  }
}
</script>

<style scoped>
.form-wrapper {
  display: flex;
  justify-content: center;
  align-items: flex-start;
  min-height: calc(100vh - 100px);
  padding: 2rem 1rem;
}

.form-card {
  background: var(--bg-card);
  border-radius: 16px;
  width: 100%;
  max-width: 550px;
  box-shadow: var(--shadow-xl);
  border: 1px solid var(--border-color);
  overflow: hidden;
}

.form-header {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  padding: 2rem;
  text-align: center;
}

.form-header h2 {
  margin: 0 0 0.5rem 0;
  font-size: 1.5rem;
  font-weight: 700;
}

.form-header p {
  margin: 0;
  opacity: 0.95;
  font-size: 0.95rem;
}

.form-body {
  padding: 2rem;
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

.input-group {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

label {
  font-weight: 600;
  color: var(--text-primary);
  font-size: 0.95rem;
  letter-spacing: 0.3px;
}

input,
textarea {
  padding: 0.875rem 1rem;
  border: 2px solid var(--border-color);
  border-radius: 8px;
  font-size: 1rem;
  font-family: inherit;
  background: white;
  transition: all 0.3s ease;
}

input:hover,
textarea:hover {
  border-color: var(--primary);
  box-shadow: 0 0 0 3px rgba(66, 185, 131, 0.05);
}

input:focus,
textarea:focus {
  outline: none;
  border-color: var(--primary);
  box-shadow: 0 0 0 4px rgba(66, 185, 131, 0.15);
}

textarea {
  resize: vertical;
  min-height: 120px;
  line-height: 1.4;
}

.grid-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1rem;
}

.actions {
  display: flex;
  gap: 1rem;
  margin-top: 1rem;
  padding-top: 1.5rem;
  border-top: 1px solid var(--border-color);
}

.btn-save,
.btn-cancel {
  flex: 1;
  padding: 0.875rem 1.5rem;
  border: none;
  border-radius: 8px;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  font-size: 0.9rem;
}

.btn-save {
  background: linear-gradient(135deg, var(--primary) 0%, var(--primary-dark) 100%);
  color: white;
  box-shadow: var(--shadow-md);
}

.btn-save:hover {
  transform: translateY(-2px);
  box-shadow: var(--shadow-lg);
}

.btn-save:active {
  transform: translateY(0);
}

.btn-cancel {
  background: var(--bg-light);
  color: var(--text-primary);
  border: 2px solid var(--border-color);
}

.btn-cancel:hover {
  background: var(--border-color);
  border-color: var(--text-secondary);
}

@media (max-width: 480px) {
  .form-wrapper {
    padding: 1rem;
  }

  .form-card {
    border-radius: 12px;
  }

  .form-header {
    padding: 1.5rem 1rem;
  }

  .form-header h2 {
    font-size: 1.25rem;
  }

  .form-body {
    padding: 1.5rem;
    gap: 1.25rem;
  }

  .grid-row {
    grid-template-columns: 1fr;
  }

  .actions {
    flex-direction: column;
  }
}
</style>

