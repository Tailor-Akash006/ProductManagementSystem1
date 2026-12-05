const API = '/api/v1/products';
const $ = (id) => document.getElementById(id);
let currentProducts = [];
const autocompleteSuggestions = {
  productName: ['Coca-Cola', 'Pepsi', 'Laptop', 'Smartphone', 'Headphones', 'Keyboard', 'Mouse', 'Monitor', 'Smartwatch', 'Television', 'Water Bottle', 'Backpack'],
  category: ['Electronics', 'Beverages', 'Clothing', 'Food & Groceries', 'Home Appliances', 'Furniture', 'Sports & Fitness', 'Books & Stationery', 'Accessories', 'Personal Care', 'Other']
};
const autocompleteFields = [];

function addUniqueSuggestions(suggestions, values) {
  const knownValues = new Set(suggestions.map(value => value.toLocaleLowerCase()));
  values.forEach(value => {
    const suggestion = String(value ?? '').trim();
    const normalized = suggestion.toLocaleLowerCase();
    if (suggestion && !knownValues.has(normalized)) {
      suggestions.push(suggestion);
      knownValues.add(normalized);
    }
  });
}

function createAutocomplete(inputId, listId, suggestions) {
  const input = $(inputId);
  const list = $(listId);
  const wrapper = input.closest('.autocomplete-wrap');
  const field = {
    input,
    list,
    suggestions,
    filteredSuggestions: [],
    activeIndex: -1,
    suppressFocusRender: false,
    close() {
      list.hidden = true;
      input.setAttribute('aria-expanded', 'false');
      input.removeAttribute('aria-activedescendant');
      field.activeIndex = -1;
    },
    select(suggestion) {
      input.value = suggestion;
      field.close();
      field.suppressFocusRender = true;
      input.focus();
      window.setTimeout(() => { field.suppressFocusRender = false; }, 0);
    },
    render() {
      const query = input.value.trim().toLocaleLowerCase();
      field.filteredSuggestions = suggestions.filter(suggestion => suggestion.toLocaleLowerCase().includes(query));
      field.activeIndex = -1;
      list.textContent = '';
      field.filteredSuggestions.forEach((suggestion, index) => {
        const option = document.createElement('button');
        option.type = 'button';
        option.tabIndex = -1;
        option.className = 'autocomplete-option';
        option.id = `${inputId}-option-${index}`;
        option.setAttribute('role', 'option');
        option.setAttribute('aria-selected', 'false');
        option.textContent = suggestion;
        option.addEventListener('click', () => field.select(suggestion));
        list.appendChild(option);
      });
      list.hidden = field.filteredSuggestions.length === 0;
      input.setAttribute('aria-expanded', String(!list.hidden));
      input.removeAttribute('aria-activedescendant');
    },
    setActive(index) {
      field.activeIndex = index;
      const options = list.querySelectorAll('[role="option"]');
      options.forEach((option, optionIndex) => {
        const isActive = optionIndex === index;
        option.setAttribute('aria-selected', String(isActive));
        if (isActive) input.setAttribute('aria-activedescendant', option.id);
      });
    }
  };

  input.addEventListener('focus', () => {
    if (field.suppressFocusRender) {
      field.suppressFocusRender = false;
      return;
    }
    field.render();
  });
  input.addEventListener('input', () => field.render());
  input.addEventListener('keydown', event => {
    if (event.key === 'Escape') {
      if (!list.hidden) {
        event.preventDefault();
        field.close();
      }
      return;
    }
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      if (list.hidden) field.render();
      if (!field.filteredSuggestions.length) return;
      event.preventDefault();
      const direction = event.key === 'ArrowDown' ? 1 : -1;
      const nextIndex = field.activeIndex === -1
        ? (direction === 1 ? 0 : field.filteredSuggestions.length - 1)
        : (field.activeIndex + direction + field.filteredSuggestions.length) % field.filteredSuggestions.length;
      field.setActive(nextIndex);
      return;
    }
    if (event.key === 'Enter' && !list.hidden && field.activeIndex >= 0) {
      event.preventDefault();
      field.select(field.filteredSuggestions[field.activeIndex]);
    }
  });
  input.addEventListener('blur', () => {
    window.setTimeout(() => {
      if (!wrapper.contains(document.activeElement)) field.close();
    }, 0);
  });
  document.addEventListener('pointerdown', event => {
    if (!wrapper.contains(event.target)) field.close();
  });

  autocompleteFields.push(field);
}

createAutocomplete('productName', 'productNameSuggestions', autocompleteSuggestions.productName);
createAutocomplete('category', 'categorySuggestions', autocompleteSuggestions.category);

function showError(message) { $('errorBox').textContent = message; $('errorBox').classList.remove('d-none'); $('successBox').classList.add('d-none'); }
function showSuccess(message) { $('successBox').textContent = message; $('successBox').classList.remove('d-none'); $('errorBox').classList.add('d-none'); }
function clearMessages() { $('errorBox').classList.add('d-none'); $('successBox').classList.add('d-none'); }
async function request(url, options = {}) {
  const response = await fetch(url, { headers: { 'Content-Type': 'application/json', ...(options.headers || {}) }, ...options });
  if (!response.ok) {
    let message = `Request failed (${response.status})`;
    try { const body = await response.json(); message = body.details ? Object.values(body.details).join('; ') : (body.error || message); } catch (_) { /* response may be empty */ }
    throw new Error(message);
  }
  if (response.status === 204) return null;
  return response.json();
}
function escapeHtml(value) { return String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])); }
function renderProducts(products) {
  currentProducts = products;
  addUniqueSuggestions(autocompleteSuggestions.productName, products.map(product => product.productName));
  addUniqueSuggestions(autocompleteSuggestions.category, products.map(product => product.category));
  autocompleteFields.forEach(field => {
    if (!field.list.hidden) field.render();
  });
  $('totalCount').textContent = products.length;
  $('lowCount').textContent = products.filter(p => p.lowStock).length;
  $('unitCount').textContent = products.reduce((sum, p) => sum + Number(p.quantity), 0);
  const rows = $('productRows');
  if (!products.length) { rows.innerHTML = '<tr><td colspan="7" class="text-center text-secondary py-4">No products found.</td></tr>'; return; }
  rows.innerHTML = products.map(p => `<tr>
    <td>${p.productId}</td><td class="fw-semibold">${escapeHtml(p.productName)}</td><td>${escapeHtml(p.category)}</td>
    <td>${Number(p.price).toFixed(2)}</td><td>${p.quantity}</td>
    <td>${p.lowStock ? '<span class="badge text-bg-warning">Low stock</span>' : '<span class="badge text-bg-success">In stock</span>'}</td>
    <td class="text-nowrap"><button class="btn btn-sm btn-outline-primary me-1" data-action="edit" data-id="${p.productId}">Edit</button><button class="btn btn-sm btn-outline-danger" data-action="delete" data-id="${p.productId}">Delete</button></td>
  </tr>`).join('');
}
async function loadProducts(url = API, label = 'Showing all products') {
  clearMessages();
  try { const products = await request(url); renderProducts(products); $('reportStatus').textContent = label; }
  catch (error) { showError(error.message); }
}
function resetForm() { $('productForm').reset(); $('productId').value = ''; $('formTitle').textContent = 'Add Product'; $('saveButton').textContent = 'Add product'; $('cancelEdit').classList.add('d-none'); }
$('productForm').addEventListener('submit', async (event) => {
  event.preventDefault(); clearMessages();
  const id = $('productId').value;
  const product = { productName: $('productName').value.trim(), category: $('category').value.trim(), price: Number($('price').value), quantity: Number($('quantity').value) };
  if (!product.productName || !product.category || !Number.isFinite(product.price) || product.price <= 0 || !Number.isInteger(product.quantity) || product.quantity < 0) { showError('Enter a name and category, a price greater than 0.00, and a whole-number quantity of 0 or more.'); return; }
  try { await request(id ? `${API}/${id}` : API, { method: id ? 'PUT' : 'POST', body: JSON.stringify(product) }); resetForm(); await loadProducts(); showSuccess(id ? 'Product updated successfully.' : 'Product added successfully.'); }
  catch (error) { showError(error.message); }
});
$('productRows').addEventListener('click', async (event) => {
  const button = event.target.closest('button[data-action]'); if (!button) return;
  const id = Number(button.dataset.id); const action = button.dataset.action;
  if (action === 'edit') {
    try { const p = await request(`${API}/${id}`); $('productId').value = p.productId; $('productName').value = p.productName; $('category').value = p.category; $('price').value = p.price; $('quantity').value = p.quantity; $('formTitle').textContent = `Edit Product #${id}`; $('saveButton').textContent = 'Save changes'; $('cancelEdit').classList.remove('d-none'); window.scrollTo({top: 0, behavior: 'smooth'}); }
    catch (error) { showError(error.message); }
  } else if (action === 'delete') {
    try {
      const p = await request(`${API}/${id}`);
      const details = [
        `Product ID: ${p.productId}`,
        `Name: ${p.productName}`,
        `Category: ${p.category}`,
        `Price: ${Number(p.price).toFixed(2)}`,
        `Quantity: ${p.quantity}`,
        `Stock status: ${p.lowStock ? 'Low stock' : 'In stock'}`
      ].join('\n');
      if (!confirm(`Are you sure you want to delete this product?\n\n${details}\n\nThis cannot be undone.`)) return;
      await request(`${API}/${id}`, {method: 'DELETE'});
      await loadProducts();
      showSuccess('Product deleted successfully.');
    } catch (error) { showError(error.message); }
  }
});
$('cancelEdit').addEventListener('click', resetForm);
$('refreshButton').addEventListener('click', () => loadProducts());
$('showAll').addEventListener('click', () => loadProducts());
$('priceReport').addEventListener('click', () => { const value = $('minPrice').value; if (value === '' || !Number.isFinite(Number(value)) || Number(value) < 0) return showError('Enter a minimum price of 0 or greater.'); loadProducts(reportUrl('price', {minPrice: value}), `Minimum price: ${Number(value).toFixed(2)}`); });
$('categoryReport').addEventListener('click', () => { const value = $('categoryFilter').value.trim(); if (!value) return showError('Enter a category to filter.'); loadProducts(reportUrl('category', {category: value}), `Category: ${value}`); });
$('topReport').addEventListener('click', () => { const value = Number($('topLimit').value); if (!Number.isInteger(value) || value < 1 || value > 100) return showError('Top-stock limit must be between 1 and 100.'); loadProducts(reportUrl('top-stock', {limit: String(value)}), `Top ${value} products by stock`); });
function reportUrl(report, parameters) { return `${API}/reports/${report}?${new URLSearchParams(parameters)}`; }
loadProducts();
