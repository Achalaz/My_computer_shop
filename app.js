// js/app.js
import { renderHome } from './pages/home.js';
import { renderProducts } from './pages/products.js';
import { renderBuilder } from './pages/builder.js';
import { initCartEvents } from './pages/cart.js';
import { showToast } from './components.js';
import { products, fetchProducts } from './data.js';
import { renderAdminLogin, renderAdminDashboard } from './pages/admin.js';

const appContainer = document.getElementById('app-container');
const currentYearSpan = document.getElementById('current-year');

// Set current year in footer
if (currentYearSpan) {
    currentYearSpan.textContent = new Date().getFullYear();
}

// Global State
export const state = {
    cart: JSON.parse(localStorage.getItem('nanotek_cart')) || [],
    compare: JSON.parse(localStorage.getItem('nanotek_compare')) || [],
    pcBuild: JSON.parse(localStorage.getItem('nanotek_build')) || {}
};

export const saveState = () => {
    localStorage.setItem('nanotek_cart', JSON.stringify(state.cart));
    localStorage.setItem('nanotek_compare', JSON.stringify(state.compare));
    localStorage.setItem('nanotek_build', JSON.stringify(state.pcBuild));
    updateCartBadge();
};

export const addToCart = (productId, quantity = 1) => {
    const product = products.find(p => p.id === productId);
    if (!product) return;
    
    const existingItem = state.cart.find(item => item.id === productId);
    if (existingItem) {
        existingItem.quantity += quantity;
    } else {
        state.cart.push({ ...product, quantity });
    }
    
    saveState();
    showToast(`${product.name} added to cart!`, 'success');
};

const updateCartBadge = () => {
    const badge = document.getElementById('cart-badge');
    if (badge) {
        const count = state.cart.reduce((acc, item) => acc + item.quantity, 0);
        badge.textContent = count;
        badge.style.display = count > 0 ? 'flex' : 'none';
    }
};

// Router
const routes = {
    '/': renderHome,
    '/products': renderProducts,
    '/builder': renderBuilder,
    '/admin': renderAdminDashboard,
    '/admin/login': renderAdminLogin
};

const router = () => {
    const path = window.location.hash.slice(1) || '/';
    const routeParts = path.split('?');
    const basePath = routeParts[0];
    
    appContainer.innerHTML = '<div class="loader-container"><div class="loader"></div></div>';
    
    // Update active nav link
    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('data-route') === basePath) {
            link.classList.add('active');
        }
    });

    window.scrollTo(0, 0);

    setTimeout(() => {
        let renderFunction = null;
        
        // Exact match
        if (routes[basePath]) {
            renderFunction = routes[basePath];
        } else if (basePath.startsWith('/product/')) {
            // Dynamic route
            const id = basePath.split('/')[2];
            import('./pages/details.js').then(module => {
                appContainer.innerHTML = '';
                appContainer.appendChild(module.renderDetails(id));
            });
            return;
        } else if (basePath === '/compare') {
            import('./pages/compare.js').then(module => {
                appContainer.innerHTML = '';
                appContainer.appendChild(module.renderCompare());
            });
            return;
        } else if (basePath === '/checkout') {
            import('./pages/cart.js').then(module => {
                appContainer.innerHTML = '';
                appContainer.appendChild(module.renderCheckout());
            });
            return;
        }

        if (renderFunction) {
            appContainer.innerHTML = '';
            appContainer.appendChild(renderFunction());
        } else {
            appContainer.innerHTML = `
                <div class="container text-center py-16" style="padding-top: 5rem; padding-bottom: 5rem;">
                    <h1 class="text-neon-cyan mb-4">404</h1>
                    <h2>Page Not Found</h2>
                    <p class="text-muted mb-8">The page you're looking for doesn't exist or has been moved.</p>
                    <a href="#/" class="btn btn-primary">Return Home</a>
                </div>
            `;
        }
    }, 300); // Simulate network delay for smooth transitions
};

// Search functionality
const initSearch = () => {
    const searchInput = document.getElementById('global-search');
    const searchResults = document.getElementById('search-results');
    
    if (!searchInput || !searchResults) return;

    searchInput.addEventListener('input', (e) => {
        const query = e.target.value.toLowerCase().trim();
        if (query.length < 2) {
            searchResults.classList.add('hidden');
            return;
        }
        
        const results = products.filter(p => 
            p.name.toLowerCase().includes(query) || 
            p.brand.toLowerCase().includes(query) ||
            p.category.toLowerCase().includes(query)
        ).slice(0, 5);
        
        searchResults.innerHTML = '';
        
        if (results.length === 0) {
            searchResults.innerHTML = '<div style="padding: 1rem; text-align: center; color: var(--text-muted);">No products found</div>';
        } else {
            results.forEach(p => {
                const item = document.createElement('a');
                item.href = `#/product/${p.id}`;
                item.style.display = 'flex';
                item.style.alignItems = 'center';
                item.style.gap = '1rem';
                item.style.padding = '0.75rem 1rem';
                item.style.borderBottom = '1px solid var(--border-color)';
                
                item.innerHTML = `
                    <img src="${p.image}" alt="${p.name}" style="width: 40px; height: 40px; object-fit: contain; border-radius: 4px;">
                    <div>
                        <div style="font-weight: 500; font-size: 0.9rem;">${p.name}</div>
                        <div class="text-neon-cyan" style="font-size: 0.8rem;">Rs. ${p.price.toLocaleString()}</div>
                    </div>
                `;
                item.addEventListener('click', () => {
                    searchResults.classList.add('hidden');
                    searchInput.value = '';
                });
                searchResults.appendChild(item);
            });
        }
        searchResults.classList.remove('hidden');
    });

    document.addEventListener('click', (e) => {
        if (!e.target.closest('.search-bar')) {
            searchResults.classList.add('hidden');
        }
    });
};

// App Initialization
const init = async () => {
    appContainer.innerHTML = '<div class="loader-container"><div class="loader"></div><div style="margin-left: 1rem;">Connecting to Database...</div></div>';
    await fetchProducts();
    window.addEventListener('hashchange', router);
    window.addEventListener('load', router);
    router(); // call router immediately after fetch
    updateCartBadge();
    initCartEvents();
    initSearch();
};

init();
