// js/pages/admin.js
import { products, saveProduct, deleteProduct, formatPrice } from '../data.js';
import { showToast } from '../components.js';

export const renderAdminLogin = () => {
    const page = document.createElement('div');
    page.className = 'page-view container flex items-center justify-center';
    page.style.minHeight = '70vh';
    
    if (sessionStorage.getItem('nanotek_admin_auth')) {
        window.location.hash = '/admin';
        return page;
    }

    page.innerHTML = `
        <form class="glass-card" id="admin-login-form" style="width: 100%; max-width: 400px; padding: 3rem 2rem;">
            <div class="text-center mb-8">
                <i class="ph-fill ph-lock-key text-neon-cyan" style="font-size: 3rem; margin-bottom: 1rem;"></i>
                <h2>Admin Login</h2>
                <p class="text-sm text-secondary">Authorized personnel only.</p>
            </div>
            
            <div class="form-group">
                <label class="form-label">Username</label>
                <input type="text" id="admin-user" class="form-control" required placeholder="Hint: admin">
            </div>
            
            <div class="form-group mb-8">
                <label class="form-label">Password</label>
                <input type="password" id="admin-pass" class="form-control" required placeholder="Hint: nanotek123">
            </div>
            
            <button type="submit" class="btn btn-primary w-full">Access Dashboard</button>
        </form>
    `;

    const form = page.querySelector('#admin-login-form');
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const user = form.querySelector('#admin-user').value;
        const pass = form.querySelector('#admin-pass').value;
        
        if (user === 'admin' && pass === 'nanotek123') {
            sessionStorage.setItem('nanotek_admin_auth', 'true');
            showToast('Authentication successful', 'success');
            window.location.hash = '/admin';
        } else {
            showToast('Invalid credentials', 'error');
        }
    });

    return page;
};

export const renderAdminDashboard = () => {
    const page = document.createElement('div');
    page.className = 'page-view container';
    page.style.padding = '2rem 1.5rem';
    
    if (!sessionStorage.getItem('nanotek_admin_auth')) {
        window.location.hash = '/admin/login';
        return page;
    }

    page.innerHTML = `
        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 2rem; border-bottom: 1px solid var(--border-color); padding-bottom: 1rem;">
            <div>
                <h1 class="text-neon-cyan" style="margin-bottom: 0;"><i class="ph-fill ph-shield-check" style="vertical-align: middle;"></i> Admin Portal</h1>
                <p class="text-muted text-sm">Manage products and inventory (MongoDB)</p>
            </div>
            <div style="display: flex; gap: 1rem;">
                <button class="btn btn-primary" id="add-product-btn"><i class="ph ph-plus"></i> Add Product</button>
                <button class="btn btn-outline" id="logout-btn"><i class="ph ph-sign-out"></i> Logout</button>
            </div>
        </div>
        
        <div class="glass-card" style="padding: 0; overflow-x: auto;">
            <table style="width: 100%; border-collapse: collapse; min-width: 800px;">
                <thead>
                    <tr style="background: rgba(0,0,0,0.2); border-bottom: 1px solid var(--border-color);">
                        <th style="padding: 1rem; text-align: left;">Image</th>
                        <th style="padding: 1rem; text-align: left;">Name</th>
                        <th style="padding: 1rem; text-align: left;">Category</th>
                        <th style="padding: 1rem; text-align: left;">Brand</th>
                        <th style="padding: 1rem; text-align: left;">Price</th>
                        <th style="padding: 1rem; text-align: center;">Stock</th>
                        <th style="padding: 1rem; text-align: center;">Actions</th>
                    </tr>
                </thead>
                <tbody id="admin-product-list">
                </tbody>
            </table>
        </div>
        
        <!-- Add/Edit Modal -->
        <div id="product-modal" class="overlay hidden" style="display: flex; align-items: center; justify-content: center; z-index: 2000;">
            <div class="glass-card" style="width: 90%; max-width: 600px; max-height: 90vh; overflow-y: auto; padding: 2rem;">
                <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 1.5rem;">
                    <h2 id="modal-title">Add New Product</h2>
                    <button class="icon-btn" id="close-product-modal"><i class="ph ph-x"></i></button>
                </div>
                <form id="product-form">
                    <input type="hidden" id="p-id">
                    <div class="form-group">
                        <label class="form-label">Product Name *</label>
                        <input type="text" id="p-name" class="form-control" required>
                    </div>
                    <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 1rem;">
                        <div class="form-group">
                            <label class="form-label">Category *</label>
                            <select id="p-cat" class="form-control" required>
                                <option value="cpu">Processor (CPU)</option>
                                <option value="gpu">Graphics Card (GPU)</option>
                                <option value="motherboard">Motherboard</option>
                                <option value="ram">Memory (RAM)</option>
                                <option value="storage">Storage</option>
                                <option value="psu">Power Supply</option>
                                <option value="case">Casing</option>
                                <option value="cooler">Cooler</option>
                                <option value="laptop">Laptop</option>
                            </select>
                        </div>
                        <div class="form-group">
                            <label class="form-label">Brand *</label>
                            <input type="text" id="p-brand" class="form-control" required>
                        </div>
                    </div>
                    <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 1rem;">
                        <div class="form-group">
                            <label class="form-label">Price (LKR) *</label>
                            <input type="number" id="p-price" class="form-control" required min="0">
                        </div>
                        <div class="form-group">
                            <label class="form-label">Image URL *</label>
                            <input type="url" id="p-image" class="form-control" required placeholder="https://...">
                        </div>
                    </div>
                    <div style="display: flex; gap: 2rem; margin-bottom: 1.5rem;">
                        <label style="display: flex; align-items: center; gap: 0.5rem; cursor: pointer;">
                            <input type="checkbox" id="p-stock" checked style="accent-color: var(--accent-cyan);"> In Stock
                        </label>
                        <label style="display: flex; align-items: center; gap: 0.5rem; cursor: pointer;">
                            <input type="checkbox" id="p-featured" style="accent-color: var(--accent-cyan);"> Featured
                        </label>
                        <label style="display: flex; align-items: center; gap: 0.5rem; cursor: pointer;">
                            <input type="checkbox" id="p-hotdeal" style="accent-color: var(--accent-cyan);"> Hot Deal
                        </label>
                    </div>
                    <div class="form-group">
                        <label class="form-label">Technical Specs (JSON Format)</label>
                        <textarea id="p-specs" class="form-control" rows="4" placeholder='{"Socket": "AM5", "Cores": 8}'></textarea>
                    </div>
                    <button type="submit" class="btn btn-primary w-full" id="save-product-btn">Save Product</button>
                </form>
            </div>
        </div>
    `;

    const renderTable = () => {
        const tbody = page.querySelector('#admin-product-list');
        tbody.innerHTML = '';
        
        if (products.length === 0) {
            tbody.innerHTML = '<tr><td colspan="7" class="text-center text-muted" style="padding: 2rem;">No products found</td></tr>';
            return;
        }

        products.forEach(p => {
            const tr = document.createElement('tr');
            tr.style.borderBottom = '1px solid var(--border-color)';
            tr.innerHTML = `
                <td style="padding: 1rem;"><img src="${p.image}" style="width: 40px; height: 40px; object-fit: contain; border-radius: 4px; background: rgba(0,0,0,0.2);"></td>
                <td style="padding: 1rem; font-weight: 500;">${p.name}</td>
                <td style="padding: 1rem; text-transform: capitalize; color: var(--text-secondary);">${p.category}</td>
                <td style="padding: 1rem; color: var(--text-secondary);">${p.brand}</td>
                <td style="padding: 1rem; color: var(--text-primary); font-weight: 600;">${formatPrice(p.price)}</td>
                <td style="padding: 1rem; text-align: center;">
                    <span class="badge ${p.inStock ? 'badge-success' : 'badge-danger'}">${p.inStock ? 'In Stock' : 'Out of Stock'}</span>
                </td>
                <td style="padding: 1rem; text-align: center; white-space: nowrap;">
                    <button class="icon-btn edit-btn" data-id="${p.id}" style="color: var(--accent-cyan); border-color: var(--accent-cyan); margin-right: 0.5rem;"><i class="ph ph-pencil-simple"></i></button>
                    <button class="icon-btn delete-btn" data-id="${p.id}" style="color: var(--danger); border-color: var(--danger);"><i class="ph ph-trash"></i></button>
                </td>
            `;
            tbody.appendChild(tr);
        });

        // Attach edit listeners
        tbody.querySelectorAll('.edit-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const id = e.currentTarget.dataset.id;
                const product = products.find(prod => prod.id === id);
                if(product) openModal(product);
            });
        });

        // Attach delete listeners
        tbody.querySelectorAll('.delete-btn').forEach(btn => {
            btn.addEventListener('click', async (e) => {
                if(confirm('Are you sure you want to delete this product?')) {
                    const id = e.currentTarget.dataset.id;
                    const b = e.currentTarget;
                    b.innerHTML = '<i class="ph ph-spinner ph-spin"></i>';
                    b.disabled = true;
                    try {
                        await deleteProduct(id);
                        showToast('Product deleted from MongoDB', 'success');
                        renderTable();
                    } catch (err) {
                        showToast('Failed to delete product', 'error');
                        b.innerHTML = '<i class="ph ph-trash"></i>';
                        b.disabled = false;
                    }
                }
            });
        });
    };

    // Modal Logic
    const modal = page.querySelector('#product-modal');
    const form = page.querySelector('#product-form');

    const openModal = (product = null) => {
        page.querySelector('#modal-title').textContent = product ? 'Edit Product' : 'Add New Product';
        if (product) {
            form.querySelector('#p-id').value = product.id;
            form.querySelector('#p-name').value = product.name;
            form.querySelector('#p-cat').value = product.category;
            form.querySelector('#p-brand').value = product.brand;
            form.querySelector('#p-price').value = product.price;
            form.querySelector('#p-image').value = product.image;
            form.querySelector('#p-stock').checked = product.inStock;
            form.querySelector('#p-featured').checked = product.featured || false;
            form.querySelector('#p-hotdeal').checked = product.isHotDeal || false;
            form.querySelector('#p-specs').value = JSON.stringify(product.specs || {}, null, 2);
        } else {
            form.reset();
            form.querySelector('#p-id').value = '';
            form.querySelector('#p-specs').value = '{}';
        }
        
        modal.classList.remove('hidden');
        void modal.offsetWidth;
        modal.classList.add('show');
    };

    const closeModal = () => {
        modal.classList.remove('show');
        setTimeout(() => modal.classList.add('hidden'), 300);
    };

    page.querySelector('#add-product-btn').addEventListener('click', () => openModal());
    page.querySelector('#close-product-modal').addEventListener('click', closeModal);

    form.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        let parsedSpecs = {};
        try {
            parsedSpecs = JSON.parse(form.querySelector('#p-specs').value);
        } catch (err) {
            showToast('Invalid JSON in Specs field', 'error');
            return;
        }

        const idVal = form.querySelector('#p-id').value;
        const isUpdate = !!idVal;
        const id = idVal || `prod-${Date.now()}`;
        
        const newProduct = {
            id: id,
            name: form.querySelector('#p-name').value,
            category: form.querySelector('#p-cat').value,
            brand: form.querySelector('#p-brand').value,
            price: Number(form.querySelector('#p-price').value),
            image: form.querySelector('#p-image').value,
            inStock: form.querySelector('#p-stock').checked,
            featured: form.querySelector('#p-featured').checked,
            isHotDeal: form.querySelector('#p-hotdeal').checked,
            specs: parsedSpecs
        };
        
        if (newProduct.specs.Socket) newProduct.socket = newProduct.specs.Socket;
        if (newProduct.specs.MemoryType) newProduct.ramType = newProduct.specs.MemoryType;
        if (newProduct.specs.Type && newProduct.category === 'ram') newProduct.ramType = newProduct.specs.Type;

        const btn = form.querySelector('#save-product-btn');
        const origText = btn.textContent;
        btn.innerHTML = '<i class="ph ph-spinner ph-spin"></i> Saving...';
        btn.disabled = true;

        try {
            await saveProduct(newProduct, isUpdate);
            showToast('Product saved to MongoDB!', 'success');
            closeModal();
            renderTable();
        } catch (err) {
            showToast(err.message || 'Failed to save product', 'error');
        } finally {
            btn.textContent = origText;
            btn.disabled = false;
        }
    });

    page.querySelector('#logout-btn').addEventListener('click', () => {
        sessionStorage.removeItem('nanotek_admin_auth');
        window.location.hash = '/admin/login';
    });

    renderTable();
    return page;
};
