// js/pages/cart.js
import { formatPrice } from '../data.js';

export const initCartEvents = () => {
    const cartToggle = document.getElementById('cart-toggle-btn');
    const closeCartBtn = document.getElementById('close-cart-btn');
    const cartSidebar = document.getElementById('cart-sidebar');
    const overlay = document.getElementById('cart-overlay');
    const checkoutBtn = document.getElementById('checkout-btn');

    const openCart = () => {
        cartSidebar.classList.add('open');
        overlay.classList.add('show');
        renderCartItems();
    };

    const closeCart = () => {
        cartSidebar.classList.remove('open');
        overlay.classList.remove('show');
    };

    cartToggle.addEventListener('click', openCart);
    closeCartBtn.addEventListener('click', closeCart);
    overlay.addEventListener('click', closeCart);
    if(checkoutBtn) checkoutBtn.addEventListener('click', closeCart);
};

export const renderCartItems = () => {
    import('../app.js').then(module => {
        const state = module.state;
        const container = document.getElementById('cart-items');
        const subtotalEl = document.getElementById('cart-subtotal');
        const totalEl = document.getElementById('cart-total');
        
        container.innerHTML = '';
        let subtotal = 0;

        if (state.cart.length === 0) {
            container.innerHTML = `<div class="text-center text-muted" style="margin-top: 2rem;"><i class="ph ph-shopping-cart" style="font-size: 3rem; margin-bottom: 1rem;"></i><br>Your cart is empty.</div>`;
            document.getElementById('checkout-btn').style.display = 'none';
        } else {
            document.getElementById('checkout-btn').style.display = 'flex';
            state.cart.forEach((item, index) => {
                subtotal += item.price * item.quantity;
                const div = document.createElement('div');
                div.style.display = 'flex';
                div.style.gap = '1rem';
                div.style.alignItems = 'center';
                div.style.paddingBottom = '1rem';
                div.style.borderBottom = '1px solid var(--border-color)';
                
                div.innerHTML = `
                    <img src="${item.image}" style="width: 60px; height: 60px; object-fit: contain; background: rgba(0,0,0,0.2); border-radius: 4px; padding: 5px;">
                    <div style="flex: 1; overflow: hidden;">
                        <h4 style="font-size: 0.9rem; margin-bottom: 0.25rem; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;">${item.name}</h4>
                        <div class="text-neon-cyan" style="font-size: 0.85rem;">${formatPrice(item.price)}</div>
                        <div style="display: flex; align-items: center; gap: 0.5rem; margin-top: 0.5rem;">
                            <button class="icon-btn qty-btn minus" data-idx="${index}" style="width: 24px; height: 24px; font-size: 0.8rem;"><i class="ph ph-minus"></i></button>
                            <span style="font-size: 0.9rem;">${item.quantity}</span>
                            <button class="icon-btn qty-btn plus" data-idx="${index}" style="width: 24px; height: 24px; font-size: 0.8rem;"><i class="ph ph-plus"></i></button>
                        </div>
                    </div>
                    <button class="icon-btn text-danger remove-cart-btn" data-idx="${index}" style="border: none; background: transparent;"><i class="ph ph-trash"></i></button>
                `;
                container.appendChild(div);
            });
        }

        subtotalEl.textContent = formatPrice(subtotal);
        totalEl.textContent = formatPrice(subtotal); // Add discount logic later if needed
        
        // Attach qty listeners
        container.querySelectorAll('.qty-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const idx = e.currentTarget.dataset.idx;
                const isPlus = e.currentTarget.classList.contains('plus');
                if (isPlus) {
                    state.cart[idx].quantity++;
                } else {
                    if (state.cart[idx].quantity > 1) state.cart[idx].quantity--;
                }
                module.saveState();
                renderCartItems();
            });
        });

        // Attach remove listeners
        container.querySelectorAll('.remove-cart-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const idx = e.currentTarget.dataset.idx;
                state.cart.splice(idx, 1);
                module.saveState();
                renderCartItems();
            });
        });
    });
};

export const renderCheckout = () => {
    const page = document.createElement('div');
    page.className = 'page-view container';
    page.style.padding = '2rem 1.5rem';

    page.innerHTML = `
        <h1 class="text-neon-cyan mb-8"><i class="ph-fill ph-credit-card"></i> Secure Checkout</h1>
        
        <div style="display: grid; grid-template-columns: 2fr 1fr; gap: 2rem;" class="checkout-grid">
            <div>
                <form class="glass-card" id="checkout-form" style="padding: 2rem;">
                    <h2 style="font-size: 1.25rem; margin-bottom: 1.5rem; border-bottom: 1px solid var(--border-color); padding-bottom: 0.5rem;">Billing Details</h2>
                    
                    <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 1rem;">
                        <div class="form-group">
                            <label class="form-label">First Name *</label>
                            <input type="text" class="form-control" required>
                        </div>
                        <div class="form-group">
                            <label class="form-label">Last Name *</label>
                            <input type="text" class="form-control" required>
                        </div>
                    </div>
                    
                    <div class="form-group">
                        <label class="form-label">Email Address *</label>
                        <input type="email" class="form-control" required>
                    </div>
                    
                    <div class="form-group">
                        <label class="form-label">Phone Number *</label>
                        <input type="tel" class="form-control" required>
                    </div>
                    
                    <div class="form-group">
                        <label class="form-label">Street Address *</label>
                        <input type="text" class="form-control" required>
                    </div>
                    
                    <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 1rem;">
                        <div class="form-group">
                            <label class="form-label">City *</label>
                            <input type="text" class="form-control" required>
                        </div>
                        <div class="form-group">
                            <label class="form-label">District *</label>
                            <select class="form-control" id="district-select" required>
                                <option value="colombo">Colombo</option>
                                <option value="gampaha">Gampaha</option>
                                <option value="kandy">Kandy</option>
                                <option value="other">Other District (Islandwide)</option>
                            </select>
                        </div>
                    </div>
                    
                    <h2 style="font-size: 1.25rem; margin-top: 2rem; margin-bottom: 1.5rem; border-bottom: 1px solid var(--border-color); padding-bottom: 0.5rem;">Payment Method</h2>
                    
                    <div style="display: flex; flex-direction: column; gap: 1rem; margin-bottom: 2rem;">
                        <label class="glass-card" style="padding: 1rem; display: flex; align-items: center; gap: 1rem; cursor: pointer; border-color: var(--accent-cyan);">
                            <input type="radio" name="payment" value="card" checked style="accent-color: var(--accent-cyan);">
                            <i class="ph ph-credit-card" style="font-size: 1.5rem; color: var(--accent-cyan);"></i>
                            <div>
                                <div style="font-weight: 500;">Credit / Debit Card</div>
                                <div class="text-sm text-secondary">Pay securely via Visa/Mastercard</div>
                            </div>
                        </label>
                        
                        <label class="glass-card" style="padding: 1rem; display: flex; align-items: center; gap: 1rem; cursor: pointer;">
                            <input type="radio" name="payment" value="bank">
                            <i class="ph ph-bank" style="font-size: 1.5rem; color: var(--accent-cyan);"></i>
                            <div>
                                <div style="font-weight: 500;">Bank Transfer</div>
                                <div class="text-sm text-secondary">Direct deposit to our commercial bank account</div>
                            </div>
                        </label>
                        
                        <label class="glass-card" style="padding: 1rem; display: flex; align-items: center; gap: 1rem; cursor: pointer;">
                            <input type="radio" name="payment" value="cod">
                            <i class="ph ph-money" style="font-size: 1.5rem; color: var(--accent-cyan);"></i>
                            <div>
                                <div style="font-weight: 500;">Cash on Delivery</div>
                                <div class="text-sm text-secondary">Pay when you receive the package</div>
                            </div>
                        </label>
                    </div>
                    
                    <button type="submit" class="btn btn-primary w-full" style="font-size: 1.1rem; padding: 1rem;">Complete Order</button>
                </form>
            </div>
            
            <!-- Order Summary -->
            <div>
                <div class="glass-card" style="padding: 2rem; position: sticky; top: 100px;">
                    <h2 style="font-size: 1.25rem; margin-bottom: 1.5rem; border-bottom: 1px solid var(--border-color); padding-bottom: 0.5rem;">Your Order</h2>
                    <div id="checkout-items" style="margin-bottom: 1.5rem;"></div>
                    
                    <div style="border-top: 1px dashed var(--border-color); padding-top: 1rem;">
                        <div style="display: flex; justify-content: space-between; margin-bottom: 0.5rem; color: var(--text-secondary);">
                            <span>Subtotal</span>
                            <span id="chk-subtotal">Rs. 0</span>
                        </div>
                        <div style="display: flex; justify-content: space-between; margin-bottom: 0.5rem; color: var(--text-secondary);">
                            <span>Shipping</span>
                            <span id="chk-shipping">Rs. 500</span>
                        </div>
                        <div style="display: flex; justify-content: space-between; margin-top: 1rem; padding-top: 1rem; border-top: 1px dashed var(--border-color); font-size: 1.25rem; font-weight: 700;">
                            <span>Total</span>
                            <span id="chk-total" class="text-neon-cyan">Rs. 0</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
        
        <style>
            @media (max-width: 900px) {
                .checkout-grid { grid-template-columns: 1fr; }
            }
        </style>
    `;

    import('../app.js').then(module => {
        const state = module.state;
        if(state.cart.length === 0) {
            page.innerHTML = `<div class="container text-center" style="padding: 5rem 0;"><h2>Your cart is empty</h2><a href="#/products" class="btn btn-primary mt-4">Return to Store</a></div>`;
            return;
        }

        const itemsContainer = page.querySelector('#checkout-items');
        let subtotal = 0;
        
        state.cart.forEach(item => {
            subtotal += item.price * item.quantity;
            itemsContainer.innerHTML += `
                <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 1rem; font-size: 0.9rem;">
                    <div style="display: flex; gap: 0.5rem; align-items: center;">
                        <span class="badge badge-cyan">${item.quantity}x</span>
                        <span style="white-space: nowrap; overflow: hidden; text-overflow: ellipsis; max-width: 150px;">${item.name}</span>
                    </div>
                    <span>${formatPrice(item.price * item.quantity)}</span>
                </div>
            `;
        });
        
        let shipping = 500;
        
        const updateTotals = () => {
            page.querySelector('#chk-subtotal').textContent = formatPrice(subtotal);
            page.querySelector('#chk-shipping').textContent = formatPrice(shipping);
            page.querySelector('#chk-total').textContent = formatPrice(subtotal + shipping);
        };
        
        page.querySelector('#district-select').addEventListener('change', (e) => {
            shipping = e.target.value === 'colombo' ? 500 : 1500;
            updateTotals();
        });
        
        updateTotals();
        
        page.querySelector('#checkout-form').addEventListener('submit', (e) => {
            e.preventDefault();
            page.innerHTML = `
                <div class="container text-center glass-card" style="padding: 5rem 2rem; max-width: 600px; margin: 4rem auto;">
                    <i class="ph-fill ph-check-circle" style="font-size: 5rem; color: var(--success); margin-bottom: 1.5rem; text-shadow: 0 0 20px rgba(0, 230, 118, 0.4);"></i>
                    <h1 class="text-neon-cyan mb-4">Order Placed Successfully!</h1>
                    <p class="text-secondary mb-4">Your invoice number is <strong>#NNT-${Math.floor(Math.random() * 100000)}</strong>.</p>
                    <p class="text-secondary mb-8">We have sent the confirmation details to your email. Our team will contact you shortly to confirm the delivery.</p>
                    <a href="#/" class="btn btn-primary" onclick="localStorage.removeItem('nanotek_cart'); window.location.reload();">Return to Home</a>
                </div>
            `;
        });
    });

    return page;
};
