// js/pages/details.js
import { getProductById, formatPrice } from '../data.js';

export const renderDetails = (id) => {
    const product = getProductById(id);
    const page = document.createElement('div');
    page.className = 'page-view container';
    page.style.padding = '2rem 1.5rem';

    if (!product) {
        page.innerHTML = `
            <div class="text-center" style="padding: 5rem 0;">
                <h2 class="text-danger mb-4">Product Not Found</h2>
                <a href="#/products" class="btn btn-primary">Return to Store</a>
            </div>
        `;
        return page;
    }

    let specsHtml = '';
    for (const [key, value] of Object.entries(product.specs)) {
        specsHtml += `
            <div style="display: flex; justify-content: space-between; padding: 0.75rem 0; border-bottom: 1px solid var(--border-color);">
                <span class="text-secondary" style="font-weight: 500;">${key.replace(/([A-Z])/g, ' $1').trim()}</span>
                <span style="color: var(--text-primary);">${value}</span>
            </div>
        `;
    }

    page.innerHTML = `
        <div style="margin-bottom: 2rem;">
            <a href="javascript:history.back()" class="text-secondary hover-cyan" style="display: inline-flex; align-items: center; gap: 0.5rem;"><i class="ph ph-arrow-left"></i> Back</a>
        </div>
        
        <div class="glass-card" style="padding: 3rem; display: grid; grid-template-columns: 1fr 1fr; gap: 4rem;">
            <!-- Image Gallery -->
            <div style="background: rgba(0,0,0,0.3); border-radius: 12px; padding: 2rem; display: flex; align-items: center; justify-content: center; border: 1px solid var(--border-color); position: relative; overflow: hidden;">
                ${product.isHotDeal ? '<div class="badge badge-danger" style="position: absolute; top: 1rem; left: 1rem;">Hot Deal</div>' : ''}
                <img src="${product.image}" alt="${product.name}" style="max-width: 100%; object-fit: contain; transform: scale(1.1);" id="main-product-img">
            </div>
            
            <!-- Details -->
            <div>
                <div class="text-secondary mb-2" style="text-transform: uppercase; letter-spacing: 1px;">${product.brand}</div>
                <h1 style="margin-bottom: 1rem; font-size: 2.2rem;">${product.name}</h1>
                
                <div style="display: flex; gap: 1rem; align-items: center; margin-bottom: 1.5rem;">
                    <div style="color: var(--warning); display: flex; gap: 2px;">
                        <i class="ph-fill ph-star"></i><i class="ph-fill ph-star"></i><i class="ph-fill ph-star"></i><i class="ph-fill ph-star"></i><i class="ph-fill ph-star-half"></i>
                    </div>
                    <span class="text-secondary text-sm">(${product.reviews} reviews)</span>
                    <span style="color: var(--border-color);">|</span>
                    <span style="color: ${product.inStock ? 'var(--success)' : 'var(--danger)'};">
                        <i class="ph-fill ${product.inStock ? 'ph-check-circle' : 'ph-x-circle'}"></i> ${product.inStock ? 'In Stock' : 'Out of Stock'}
                    </span>
                </div>
                
                <div class="text-neon-cyan" style="font-size: 2.5rem; font-weight: 700; font-family: var(--font-heading); margin-bottom: 2rem;">
                    ${formatPrice(product.price)}
                </div>
                
                <div style="display: flex; gap: 1rem; margin-bottom: 3rem;">
                    <button class="btn btn-primary w-full" id="detail-add-cart" style="padding: 1rem; font-size: 1.1rem;">
                        <i class="ph ph-shopping-cart-simple"></i> Add to Cart
                    </button>
                    <button class="icon-btn" id="add-to-compare" title="Add to Compare" style="width: 50px; height: 50px;">
                        <i class="ph ph-scales"></i>
                    </button>
                </div>
                
                <!-- Specs Tabs -->
                <div>
                    <div style="display: flex; gap: 2rem; border-bottom: 1px solid var(--border-color); margin-bottom: 1.5rem;">
                        <button class="nav-link active" style="background: none; border: none; font-size: 1.1rem; cursor: pointer; padding-bottom: 0.5rem;">Specifications</button>
                    </div>
                    <div>
                        ${specsHtml}
                    </div>
                </div>
                
                <div style="margin-top: 2rem; padding-top: 2rem; border-top: 1px solid var(--border-color);">
                    <div style="display: flex; align-items: center; gap: 1rem; color: var(--text-secondary); margin-bottom: 0.5rem;">
                        <i class="ph ph-shield-check" style="font-size: 1.5rem; color: var(--accent-cyan);"></i>
                        <span>3 Years Comprehensive Warranty</span>
                    </div>
                    <div style="display: flex; align-items: center; gap: 1rem; color: var(--text-secondary);">
                        <i class="ph ph-truck" style="font-size: 1.5rem; color: var(--accent-cyan);"></i>
                        <span>Islandwide Delivery within 2-3 Working Days</span>
                    </div>
                </div>
            </div>
        </div>
        
        <style>
            .hover-cyan:hover { color: var(--accent-cyan) !important; }
            @media (max-width: 768px) {
                .glass-card { grid-template-columns: 1fr !important; }
            }
        </style>
    `;

    // Add to cart listener
    const addBtn = page.querySelector('#detail-add-cart');
    addBtn.addEventListener('click', () => {
        import('../app.js').then(module => {
            module.addToCart(product.id);
        });
    });
    
    // Add to compare listener
    const compareBtn = page.querySelector('#add-to-compare');
    compareBtn.addEventListener('click', () => {
        import('../app.js').then(module => {
            const state = module.state;
            if (state.compare.length >= 3) {
                import('../components.js').then(c => c.showToast('Compare list full (Max 3)', 'error'));
                return;
            }
            if (state.compare.find(p => p.id === product.id)) {
                import('../components.js').then(c => c.showToast('Product already in compare list', 'info'));
                return;
            }
            state.compare.push(product);
            module.saveState();
            import('../components.js').then(c => c.showToast('Added to comparison', 'success'));
        });
    });

    return page;
};
