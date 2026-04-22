const API_URL = '/api/products';

const productForm = document.getElementById('productForm');
const productIdInput = document.getElementById('productId');
const nameInput = document.getElementById('name');
const priceInput = document.getElementById('price');
const categoryInput = document.getElementById('category');
const stockInput = document.getElementById('stock');
const productsTableBody = document.getElementById('productsTableBody');
const messageElement = document.getElementById('message');
const cancelBtn = document.getElementById('cancelBtn');
const refreshBtn = document.getElementById('refreshBtn');

function showMessage(message, type = 'success') {
  messageElement.textContent = message;
  messageElement.className = type;
}

function resetForm() {
  productForm.reset();
  productIdInput.value = '';
  cancelBtn.hidden = true;
}

function toPayload() {
  return {
    name: nameInput.value.trim(),
    price: Number(priceInput.value),
    category: categoryInput.value.trim(),
    stock: Number(stockInput.value)
  };
}

function renderProducts(products) {
  productsTableBody.innerHTML = '';

  if (products.length === 0) {
    productsTableBody.innerHTML = '<tr><td colspan="6">No products found.</td></tr>';
    return;
  }

  products.forEach((product) => {
    const row = document.createElement('tr');
    row.innerHTML = `
      <td>${product.id}</td>
      <td>${product.name}</td>
      <td>$${product.price.toFixed(2)}</td>
      <td>${product.category}</td>
      <td>${product.stock}</td>
      <td>
        <button data-action="edit" data-id="${product.id}">Edit</button>
        <button class="danger" data-action="delete" data-id="${product.id}">Delete</button>
      </td>
    `;
    productsTableBody.appendChild(row);
  });
}

async function fetchProducts() {
  try {
    const res = await fetch(API_URL);
    const data = await res.json();
    renderProducts(data);
  } catch (error) {
    showMessage('Failed to load products.', 'error');
  }
}

async function createProduct(payload) {
  const res = await fetch(API_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  });

  if (!res.ok) {
    const error = await res.json();
    throw new Error(error.error || 'Failed to create product');
  }

  return res.json();
}

async function updateProduct(id, payload) {
  const res = await fetch(`${API_URL}/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  });

  if (!res.ok) {
    const error = await res.json();
    throw new Error(error.error || 'Failed to update product');
  }

  return res.json();
}

async function deleteProduct(id) {
  const res = await fetch(`${API_URL}/${id}`, {
    method: 'DELETE'
  });

  if (!res.ok) {
    const error = await res.json();
    throw new Error(error.error || 'Failed to delete product');
  }

  return res.json();
}

productForm.addEventListener('submit', async (event) => {
  event.preventDefault();

  const payload = toPayload();
  const id = productIdInput.value;

  try {
    if (id) {
      await updateProduct(id, payload);
      showMessage('Product updated successfully.');
    } else {
      await createProduct(payload);
      showMessage('Product created successfully.');
    }

    resetForm();
    await fetchProducts();
  } catch (error) {
    showMessage(error.message, 'error');
  }
});

productsTableBody.addEventListener('click', async (event) => {
  const target = event.target;
  const action = target.dataset.action;
  const id = target.dataset.id;

  if (!action || !id) return;

  if (action === 'edit') {
    const row = target.closest('tr').children;
    productIdInput.value = id;
    nameInput.value = row[1].textContent;
    priceInput.value = Number(row[2].textContent.replace('$', ''));
    categoryInput.value = row[3].textContent;
    stockInput.value = row[4].textContent;
    cancelBtn.hidden = false;
    showMessage('Editing product ID ' + id + '.');
  }

  if (action === 'delete') {
    try {
      await deleteProduct(id);
      showMessage('Product deleted successfully.');
      await fetchProducts();
    } catch (error) {
      showMessage(error.message, 'error');
    }
  }
});

cancelBtn.addEventListener('click', () => {
  resetForm();
  showMessage('Edit canceled.');
});

refreshBtn.addEventListener('click', fetchProducts);

fetchProducts();
