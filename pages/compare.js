// js/pages/compare.js
import { formatPrice } from '../data.js';

export const renderCompare = () => {
    const page = document.createElement('div');
    page.className = 'page-view container';
    page.style.padding = '2rem 1.5rem';

    page.innerHTML = `
        <div style="text-align: center; margin-bottom: 3rem;">
            <h1 class="text-neon-cyan"><i class="ph-fill ph-scales" style="vertical-align: middle;"></i> Compare Products</h1>
            <p class="text-secondary text-sm">Compare technical specifications side-by-side.</p>
        </div>
        <div id="compare-grid" style="overflow-x: auto; padding-bottom: 1rem;"></div>
    `;

    import('../app.js').then(module => {
        const grid = page.querySelector('#compare-grid');
        const compareItems = module.state.compare;

        if (compareItems.length === 0) {
            grid.innerHTML = `
                <div class="glass-card text-center" style="padding: 4rem 2rem;">
                    <i class="ph ph-scales mb-4" style="font-size: 3rem; color: var(--text-muted);"></i>
                    <h3 class="text-muted mb-4">No products in compare list.</h3>
                    <a href="#/products" class="btn btn-primary">Go to Store</a>
                </div>
            `;
            return;
        }

        // Collect all possible spec keys
        const allSpecKeys = new Set();
        compareItems.forEach(p => {
            if(p.specs) Object.keys(p.specs).forEach(k => allSpecKeys.add(k));
        });

        let tableHtml = `
            <table style="width: 100%; min-width: 600px; border-collapse: collapse;">
                <thead>
                    <tr>
                        <th style="padding: 1rem; border: 1px solid var(--border-color); width: 200px;">Features</th>
                        ${compareItems.map((p, index) => `
                            <th style="padding: 1rem; border: 1px solid var(--border-color); text-align: center; vertical-align: top;">
                                <div style="position: relative;">
                                    <button class="icon-btn remove-compare-btn" data-index="${index}" style="position: absolute; top: -10px; right: -10px; width: 30px; height: 30px; z-index: 10;"><i class="ph ph-x"></i></button>
                                    <img src="${p.image}" style="width: 100px; height: 100px; object-fit: contain; margin-bottom: 1rem;">
                                    <h4 style="font-size: 1rem; margin-bottom: 0.5rem; min-height: 2.5em; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden;">${p.name}</h4>
                                    <div class="text-neon-cyan" style="font-weight: 700; margin-bottom: 1rem;">${formatPrice(p.price)}</div>
                                    <button class="btn btn-primary add-cart-btn" data-id="${p.id}" style="padding: 0.5rem; width: 100%; font-size: 0.9rem;">Add to Cart</button>
                                </div>
                            </th>
                        `).join('')}
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td style="padding: 1rem; border: 1px solid var(--border-color); font-weight: 500; background: var(--bg-surface-light);">Brand</td>
                        ${compareItems.map(p => `
                            <td style="padding: 1rem; border: 1px solid var(--border-color); text-align: center; color: var(--text-secondary);">${p.brand}</td>
                        `).join('')}
                    </tr>
                    <tr>
                        <td style="padding: 1rem; border: 1px solid var(--border-color); font-weight: 500; background: var(--bg-surface-light);">Category</td>
                        ${compareItems.map(p => `
                            <td style="padding: 1rem; border: 1px solid var(--border-color); text-align: center; color: var(--text-secondary); text-transform: capitalize;">${p.category}</td>
                        `).join('')}
                    </tr>
        `;

        [...allSpecKeys].forEach(key => {
            const formattedKey = key.replace(/([A-Z])/g, ' $1').trim();
            tableHtml += `
                <tr>
                    <td style="padding: 1rem; border: 1px solid var(--border-color); font-weight: 500; background: var(--bg-surface-light);">${formattedKey}</td>
                    ${compareItems.map(p => `
                        <td style="padding: 1rem; border: 1px solid var(--border-color); text-align: center; color: var(--text-primary);">${p.specs && p.specs[key] ? p.specs[key] : '-'}</td>
                    `).join('')}
                </tr>
            `;
        });

        tableHtml += `</tbody></table>`;
        grid.innerHTML = tableHtml;

        // Listeners
        grid.querySelectorAll('.remove-compare-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const idx = e.currentTarget.dataset.index;
                module.state.compare.splice(idx, 1);
                module.saveState();
                // Rerender
                window.location.reload(); 
            });
        });

        grid.querySelectorAll('.add-cart-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                module.addToCart(e.currentTarget.dataset.id);
            });
        });

    });

    return page;
};
