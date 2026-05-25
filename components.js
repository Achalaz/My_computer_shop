// js/components.js
import { formatPrice } from './data.js';

export const createProductCard = (product) => {
    const card = document.createElement('div');
    card.className = 'glass-card product-card';
    card.style.display = 'flex';
    card.style.flexDirection = 'column';
    card.style.height = '100%';
    card.style.position = 'relative';
    card.style.overflow = 'hidden';

    let badgesHtml = '';
    if (product.isHotDeal) {
        badgesHtml += '<div class="badge badge-danger" style="position: absolute; top: 1rem; left: 1rem; z-index: 2;">Hot Deal</div>';
    } else if (product.featured) {
        badgesHtml += '<div class="badge badge-cyan" style="position: absolute; top: 1rem; left: 1rem; z-index: 2;">Featured</div>';
    }

    card.innerHTML = `
        ${badgesHtml}
        <a href="#/product/${product.id}" style="display: block; text-align: center; margin-bottom: 1rem; flex: 1; padding: 1rem; background: rgba(0,0,0,0.2); border-radius: 8px;">
            <img src="${product.image}" alt="${product.name}" style="max-width: 100%; height: 200px; object-fit: contain; transition: transform 0.3s ease;" class="product-img">
        </a>
        <div style="margin-bottom: 0.5rem; display: flex; justify-content: space-between; align-items: center;">
            <span class="text-muted text-sm" style="text-transform: uppercase;">${product.brand}</span>
            <span class="text-sm" style="color: var(--success);"><i class="ph-fill ph-check-circle"></i> In Stock</span>
        </div>
        <h3 style="font-size: 1.1rem; margin-bottom: 1rem; font-family: var(--font-body); font-weight: 600; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; height: 2.8em;">
            <a href="#/product/${product.id}">${product.name}</a>
        </h3>
        <div style="margin-top: auto; display: flex; align-items: center; justify-content: space-between;">
            <div class="text-neon-cyan" style="font-size: 1.25rem; font-weight: 700; font-family: var(--font-heading);">
                ${formatPrice(product.price)}
            </div>
            <button class="icon-btn add-to-cart-btn" data-id="${product.id}" title="Add to Cart">
                <i class="ph ph-shopping-cart-simple"></i>
            </button>
        </div>
    `;

    // Add hover effect for image
    const img = card.querySelector('.product-img');
    card.addEventListener('mouseenter', () => img.style.transform = 'scale(1.08)');
    card.addEventListener('mouseleave', () => img.style.transform = 'scale(1)');

    // Add to cart event
    const addBtn = card.querySelector('.add-to-cart-btn');
    addBtn.addEventListener('click', (e) => {
        e.preventDefault();
        import('./app.js').then(module => {
            module.addToCart(product.id);
        });
    });

    return card;
};

export const showToast = (message, type = 'info') => {
    const container = document.getElementById('toast-container');
    if (!container) return;

    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    
    let icon = 'ph-info';
    if (type === 'success') icon = 'ph-check-circle';
    if (type === 'error') icon = 'ph-warning-circle';

    toast.innerHTML = `
        <i class="ph-fill ${icon}" style="font-size: 1.5rem; color: var(--${type === 'info' ? 'accent-cyan' : type === 'error' ? 'danger' : 'success'});"></i>
        <div style="font-weight: 500;">${message}</div>
    `;
    
    container.appendChild(toast);
    
    // Animate in
    requestAnimationFrame(() => {
        toast.classList.add('show');
    });

    // Remove after 3 seconds
    setTimeout(() => {
        toast.classList.remove('show');
        setTimeout(() => toast.remove(), 300);
    }, 3000);
};
