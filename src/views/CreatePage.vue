<template>
  <div class="form-view">
    <div class="form-card">
      <div class="card-header">
        <h2>➕ Add New Product</h2>
        <p>Register a new item in the Oracle database</p>
      </div>

      <div class="form-body">
        <div class="input-group">
          <label>Product Name *</label>
          <input v-model="product.name" type="text" placeholder="Enter name" />
        </div>

        <div class="input-group">
          <label>Description</label>
          <textarea
            v-model="product.description"
            rows="3"
            placeholder="Brief details..."
          ></textarea>
        </div>

        <div class="grid-row">
          <div class="input-group">
            <label>Price ($) *</label>
            <input v-model.number="product.price" type="number" step="0.01" />
          </div>
          <div class="input-group">
            <label>Quantity *</label>
            <input v-model.number="product.quantity" type="number" />
          </div>
        </div>

        <div class="input-group">
          <label>Category *</label>
          <input v-model="product.category" type="text" placeholder="e.g. Drink" />
        </div>
      </div>

      <div class="form-footer">
        <button @click="handleSave" class="btn-save">SAVE PRODUCT</button>
        <button @click="$router.push('/inventory')" class="btn-cancel">CANCEL</button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import ProductService from '@/services/ProductService'

const router = useRouter()
const product = ref({ name: '', description: '', price: 0, quantity: 0, category: '' })

const handleSave = async () => {
  if (!product.value.name || !product.value.category) {
    alert('Please fill in required fields.')
    return
  }
  try {
    // UPDATED: Using .create() to match your service file
    await ProductService.create(product.value)
    alert('Product added successfully!')
    router.push('/inventory')
  } catch (err) {
    console.error(err)
    alert('Failed to create product. Check if Spring Boot is running.')
  }
}
</script>

<style scoped>
.form-view {
  display: flex;
  justify-content: center;
  padding-top: 20px;
}
.form-card {
  background: white;
  border-radius: 16px;
  width: 100%;
  max-width: 600px;
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.05);
  overflow: hidden;
}
.card-header {
  background: #0f172a;
  color: white;
  padding: 30px;
  text-align: center;
}
.card-header h2 {
  margin: 0;
  font-size: 1.5rem;
}
.card-header p {
  margin: 10px 0 0;
  opacity: 0.7;
  font-size: 0.9rem;
}
.form-body {
  padding: 30px;
  display: flex;
  flex-direction: column;
  gap: 20px;
}
.input-group {
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.input-group label {
  font-weight: 600;
  color: #475569;
  font-size: 0.9rem;
}
input,
textarea {
  padding: 12px;
  border: 1px solid #e2e8f0;
  border-radius: 8px;
  font-size: 1rem;
  transition: 0.2s;
}
input:focus {
  outline: none;
  border-color: #42b983;
  box-shadow: 0 0 0 3px rgba(66, 185, 131, 0.1);
}
.grid-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 20px;
}
.form-footer {
  padding: 0 30px 30px;
  display: flex;
  gap: 15px;
}
.btn-save {
  flex: 2;
  background: #42b983;
  color: white;
  border: none;
  padding: 14px;
  border-radius: 8px;
  font-weight: bold;
  cursor: pointer;
  transition: 0.3s;
}
.btn-save:hover {
  background: #37a372;
  transform: translateY(-2px);
}
.btn-cancel {
  flex: 1;
  background: transparent;
  border: 1px solid #e2e8f0;
  padding: 14px;
  border-radius: 8px;
  cursor: pointer;
  color: #64748b;
}
@media (max-width: 480px) {
  .grid-row {
    grid-template-columns: 1fr;
  }
}
</style>
