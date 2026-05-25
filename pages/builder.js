// js/pages/builder.js
import { products, formatPrice } from '../data.js';
import { showToast } from '../components.js';

const builderSlots = [
    { id: 'cpu', name: 'Processor (CPU)', icon: 'ph-cpu', req: true },
    { id: 'motherboard', name: 'Motherboard', icon: 'ph-motherboard', req: true },
    { id: 'ram', name: 'Memory (RAM)', icon: 'ph-memory', req: true },
    { id: 'gpu', name: 'Graphics Card (VGA)', icon: 'ph-graphics-card', req: false },
    { id: 'storage', name: 'Storage', icon: 'ph-hard-drive', req: true },
    { id: 'psu', name: 'Power Supply (PSU)', icon: 'ph-plug', req: true },
    { id: 'case', name: 'Casing', icon: 'ph-desktop-tower', req: true },
    { id: 'cooler', name: 'Cooler', icon: 'ph-fan', req: false }
];

export const renderBuilder = () => {
    const page = document.createElement('div');
    page.className = 'page-view container';
    page.style.padding = '2rem 1.5rem';

    page.innerHTML = `
        <div style="text-align: center; margin-bottom: 3rem;">
            <h1 class="text-neon-cyan"><i class="ph-fill ph-cpu" style="vertical-align: middle;"></i> Custom PC Builder</h1>
            <p class="text-secondary text-sm">Build your dream rig. Our system will check compatibility.</p>
        </div>
        
        <div style="display: grid; grid-template-columns: 2fr 1fr; gap: 2rem;">
            <div id="builder-slots"></div>
            
            <div style="position: sticky; top: 100px; align-self: start;">
                <div class="glass-card" style="padding: 2rem;">
                    <h2 style="border-bottom: 1px solid var(--border-color); padding-bottom: 1rem; margin-bottom: 1.5rem;">Build Summary</h2>
                    <div id="build-summary-list" style="margin-bottom: 1.5rem; min-height: 100px;"></div>
                    
                    <div style="display: flex; justify-content: space-between; color: var(--text-secondary); margin-bottom: 0.5rem; font-size: 0.9rem;">
                        <span>Est. Power Draw:</span>
                        <span id="est-power" class="text-primary">0W</span>
                    </div>
                    
                    <div id="compatibility-warnings" style="margin-bottom: 1rem;"></div>
                    
                    <div style="border-top: 1px dashed var(--border-color); padding-top: 1rem; margin-top: 1rem;">
                        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 1.5rem;">
                            <span style="font-weight: 500;">Total Estimate</span>
                            <span id="build-total" class="text-neon-cyan" style="font-size: 1.5rem; font-weight: 700;">Rs. 0</span>
                        </div>
                        <button id="add-build-cart" class="btn btn-primary w-full mb-2"><i class="ph ph-shopping-cart-simple"></i> Add Build to Cart</button>
                        <button id="clear-build" class="btn btn-outline w-full"><i class="ph ph-trash"></i> Clear Build</button>
                    </div>
                </div>
            </div>
        </div>
        
        <!-- Component Selection Modal -->
        <div id="picker-modal" class="overlay hidden" style="display: flex; align-items: center; justify-content: center;">
            <div class="glass-card" style="width: 90%; max-width: 800px; max-height: 80vh; display: flex; flex-direction: column; padding: 0;">
                <div style="padding: 1.5rem; border-bottom: 1px solid var(--border-color); display: flex; justify-content: space-between; align-items: center;">
                    <h2 id="modal-title" style="margin: 0;">Select Component</h2>
                    <button class="icon-btn" id="close-modal"><i class="ph ph-x"></i></button>
                </div>
                <div id="modal-list" style="padding: 1.5rem; overflow-y: auto; flex: 1; display: grid; grid-template-columns: repeat(auto-fill, minmax(200px, 1fr)); gap: 1rem;">
                </div>
            </div>
        </div>
        
        <style>
            @media (max-width: 900px) {
                .page-view > div:nth-child(2) { grid-template-columns: 1fr; }
            }
            .slot-row {
                display: grid;
                grid-template-columns: 200px 1fr auto;
                align-items: center;
                gap: 1rem;
                background: var(--bg-surface);
                border: 1px solid var(--border-color);
                border-radius: 8px;
                padding: 1rem;
                margin-bottom: 1rem;
                transition: all var(--transition-fast);
            }
            .slot-row:hover { border-color: rgba(0, 229, 255, 0.3); }
            @media (max-width: 600px) {
                .slot-row { grid-template-columns: 1fr; text-align: center; justify-items: center; }
            }
        </style>
    `;

    import('../app.js').then(module => {
        let build = module.state.pcBuild || {};
        
        const renderSlots = () => {
            const container = page.querySelector('#builder-slots');
            container.innerHTML = '';
            
            builderSlots.forEach(slot => {
                const item = build[slot.id];
                const row = document.createElement('div');
                row.className = 'slot-row';
                
                let contentHtml = '';
                if (item) {
                    contentHtml = `
                        <div style="display: flex; align-items: center; gap: 1rem; text-align: left;">
                            <img src="${item.image}" style="width: 50px; height: 50px; object-fit: contain; border-radius: 4px; background: rgba(0,0,0,0.2);">
                            <div>
                                <div style="font-weight: 600; font-size: 0.95rem;">${item.name}</div>
                                <div class="text-neon-cyan" style="font-size: 0.9rem;">${formatPrice(item.price)}</div>
                            </div>
                        </div>
                    `;
                } else {
                    contentHtml = `<div class="text-muted" style="font-style: italic;">No component selected</div>`;
                }

                row.innerHTML = `
                    <div style="font-weight: 500; color: var(--text-secondary); display: flex; align-items: center; gap: 0.5rem; justify-content: flex-start;">
                        <i class="ph ${slot.icon}" style="font-size: 1.25rem;"></i> ${slot.name} ${slot.req ? '<span class="text-danger">*</span>' : ''}
                    </div>
                    ${contentHtml}
                    <div style="display: flex; gap: 0.5rem;">
                        <button class="btn btn-primary select-btn" style="padding: 0.5rem 1rem;" data-slot="${slot.id}">
                            ${item ? 'Change' : 'Select'}
                        </button>
                        ${item ? `<button class="icon-btn remove-btn" data-slot="${slot.id}"><i class="ph ph-x"></i></button>` : ''}
                    </div>
                `;
                container.appendChild(row);
            });
            
            // Attach Select Listeners
            container.querySelectorAll('.select-btn').forEach(btn => {
                btn.addEventListener('click', (e) => openModal(e.target.dataset.slot));
            });
            // Attach Remove Listeners
            container.querySelectorAll('.remove-btn').forEach(btn => {
                btn.addEventListener('click', (e) => {
                    const slot = e.currentTarget.dataset.slot;
                    delete build[slot];
                    updateBuild();
                });
            });
        };

        const updateSummary = () => {
            const summaryList = page.querySelector('#build-summary-list');
            const totalEl = page.querySelector('#build-total');
            const powerEl = page.querySelector('#est-power');
            const warnEl = page.querySelector('#compatibility-warnings');
            
            summaryList.innerHTML = '';
            let total = 0;
            let powerDraw = 0;
            const items = Object.values(build);
            
            if (items.length === 0) {
                summaryList.innerHTML = '<div class="text-muted text-sm text-center">Your build is empty.</div>';
            } else {
                items.forEach(item => {
                    total += item.price;
                    if (item.powerDraw) powerDraw += item.powerDraw;
                    // Add generic TDP logic for CPU
                    if (item.category === 'cpu' && item.specs && item.specs.TDP) {
                        powerDraw += parseInt(item.specs.TDP);
                    }
                    
                    summaryList.innerHTML += `
                        <div style="display: flex; justify-content: space-between; margin-bottom: 0.5rem; font-size: 0.85rem;">
                            <span style="white-space: nowrap; overflow: hidden; text-overflow: ellipsis; max-width: 60%;">${item.name}</span>
                            <span class="text-neon-cyan">${formatPrice(item.price)}</span>
                        </div>
                    `;
                });
            }
            
            // Allow ~50W for motherboard/fans/drives
            if (items.length > 0) powerDraw += 50; 
            
            totalEl.textContent = formatPrice(total);
            powerEl.textContent = `${powerDraw}W`;
            
            // Compatibility Checks
            let warnings = [];
            
            if (build.cpu && build.motherboard) {
                if (build.cpu.socket !== build.motherboard.socket) {
                    warnings.push(`Incompatible Socket: CPU (${build.cpu.socket}) does not match Motherboard (${build.motherboard.socket}).`);
                }
            }
            
            if (build.motherboard && build.ram) {
                if (build.motherboard.ramType !== build.ram.ramType) {
                    warnings.push(`Incompatible RAM: Motherboard uses ${build.motherboard.ramType} but RAM is ${build.ram.ramType}.`);
                }
            }
            
            if (build.psu && powerDraw > 0) {
                if (build.psu.wattage < powerDraw + 100) {
                    warnings.push(`Insufficient Power: PSU is ${build.psu.wattage}W but est. draw is ${powerDraw}W. Recommend a larger PSU.`);
                }
            }
            
            if (warnings.length > 0) {
                warnEl.innerHTML = warnings.map(w => `<div class="badge badge-danger w-full mb-2" style="white-space: normal; text-align: left; padding: 0.5rem;"><i class="ph-fill ph-warning-circle"></i> ${w}</div>`).join('');
            } else {
                warnEl.innerHTML = '';
            }
        };

        const updateBuild = () => {
            module.state.pcBuild = build;
            module.saveState();
            renderSlots();
            updateSummary();
        };

        const modal = page.querySelector('#picker-modal');
        const modalList = page.querySelector('#modal-list');
        const modalTitle = page.querySelector('#modal-title');
        
        const openModal = (category) => {
            modalTitle.textContent = `Select ${category.toUpperCase()}`;
            modalList.innerHTML = '';
            
            const items = products.filter(p => p.category === category);
            
            items.forEach(item => {
                const card = document.createElement('div');
                card.className = 'glass-card';
                card.style.padding = '1rem';
                card.style.cursor = 'pointer';
                card.style.display = 'flex';
                card.style.flexDirection = 'column';
                card.style.textAlign = 'center';
                
                card.innerHTML = `
                    <img src="${item.image}" style="height: 100px; object-fit: contain; margin-bottom: 1rem; border-radius: 4px;">
                    <div style="font-size: 0.85rem; font-weight: 500; margin-bottom: 0.5rem; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; height: 2.5em;">${item.name}</div>
                    <div class="text-neon-cyan" style="font-weight: 700; margin-top: auto;">${formatPrice(item.price)}</div>
                `;
                
                card.addEventListener('click', () => {
                    build[category] = item;
                    updateBuild();
                    modal.classList.remove('show');
                    setTimeout(() => modal.classList.add('hidden'), 300);
                });
                
                modalList.appendChild(card);
            });
            
            modal.classList.remove('hidden');
            // trigger reflow
            void modal.offsetWidth;
            modal.classList.add('show');
        };

        page.querySelector('#close-modal').addEventListener('click', () => {
            modal.classList.remove('show');
            setTimeout(() => modal.classList.add('hidden'), 300);
        });
        
        page.querySelector('#clear-build').addEventListener('click', () => {
            build = {};
            updateBuild();
        });
        
        page.querySelector('#add-build-cart').addEventListener('click', () => {
            const items = Object.values(build);
            if (items.length === 0) {
                showToast('Build is empty!', 'error');
                return;
            }
            items.forEach(item => module.addToCart(item.id));
            showToast('Full PC Build added to cart!', 'success');
            build = {};
            updateBuild();
            document.getElementById('cart-toggle-btn').click(); // open cart
        });

        // Init
        updateBuild();
    });

    return page;
};
