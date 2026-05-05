/* ==========================================
   PREMIUM MOKSHITA CHATBOT LOGIC
   ========================================== */

document.addEventListener('DOMContentLoaded', () => {
    // DOM Elements
    const chatBtn = document.getElementById('mokshita-chat-btn');
    const chatWindow = document.getElementById('mokshita-chat-window');
    const closeBtn = document.getElementById('mokshita-close-btn');
    const chatBody = document.getElementById('chat-body');
    const chatInput = document.getElementById('chat-input');
    const sendBtn = document.getElementById('chat-send-btn');
    const typingIndicator = document.getElementById('chat-typing-indicator');
    const badge = document.getElementById('cb-badge');
    const tooltip = document.querySelector('.cb-tooltip');

    if (!chatBtn || !chatWindow) return; // Exit if not in DOM

    // State Variables
    let isChatOpen = false;
    let hasGreeted = false;
    let inactivityTimer = null;
    let hasFollowedUp = false;

    // --- 🧠 PREDEFINED KNOWLEDGE BASE ---
    const knowledgeBase = {
        whatsapp: "https://wa.me/918871872924",
        products: [
            { id: "watercolor-paint", name: "Taj Mahal Watercolour", price: 600, origin: "Agra, UP", image: "images/items/watercolourtajmahal1.jpeg", keywords: ["painting", "taj", "watercolour", "art", "paintings"] },
            { id: "pichwai-art", name: "Pichwai Art", price: 650, origin: "Nathdwara, Rajasthan", image: "images/items/pichwai art3.jpeg", keywords: ["pichwai", "art", "painting", "rajasthan"] },
            { id: "coaster-plates", name: "Marble Tortoise", price: 430, origin: "Agra, UP", image: "images/items/Handcrafted marble plates with floral design (1).png", keywords: ["marble", "tortoise", "decor", "gift", "500", "under 500"] },
            { id: "wooden-ganesha", name: "Wooden Dice", price: 370, origin: "Saharanpur, UP", image: "images/items/Wooden dice and wooden die holder.jpg.jpeg", keywords: ["wood", "wooden", "dice", "game", "gift", "500"] },
            { id: "crochet-doll", name: "Crochet Doll", price: 750, origin: "Local", image: "images/items/Handmade crochet doll with vibrant yarn details.png", keywords: ["crochet", "doll", "toy", "handmade"] },
            { id: "elephant-pouch", name: "Zardozi Double Elephant", price: 480, origin: "Agra/Jaipur", image: "images/items/Intricate Zardozi embroidered elephant pouches.png", keywords: ["zardozi", "elephant", "textile", "gift", "500"] }
        ],
        travel: [
            { name: "Mughal Splendour (Agra)", duration: "3D/2N", price: "4,999", keywords: ["agra", "taj", "tour", "mughal"] },
            { name: "Delhi Through Time", duration: "3D/2N", price: "3,499", keywords: ["delhi", "tour", "fort"] },
            { name: "The Pink City (Jaipur)", duration: "4D/3N", price: "5,499", keywords: ["jaipur", "pink city", "tour"] }
        ]
    };

    // --- 🎛️ CORE CHAT LOGIC ---
    function getBotResponse(input) {
        const lower = input.toLowerCase();

        // 1. Contact Intent
        if (lower.includes("contact") || lower.includes("whatsapp") || lower.includes("number") || lower.includes("phone")) {
            return {
                text: "Talk to us directly for custom orders or any queries. We'd love to help you!",
                buttons: [{ label: "📞 Message on WhatsApp", url: knowledgeBase.whatsapp, type: "link" }]
            };
        }

        // 2. Travel Intent
        if (lower.includes("travel") || lower.includes("trip") || lower.includes("tour") || lower.includes("package") || lower.includes("experience")) {
            let resText = "Here are our curated cultural travel experiences:\n";
            knowledgeBase.travel.forEach(t => { resText += `\n• **${t.name}** (${t.duration}) - ₹${t.price}`; });
            resText += "\n\nPlan your perfect getaway with us today.";
            return {
                text: resText,
                buttons: [
                    { label: "✈️ Enquire via WhatsApp", url: `${knowledgeBase.whatsapp}?text=Hi, I want to know more about your travel packages.`, type: "link" },
                    { label: "🖼️ View Art Products", action: "products", type: "reply" }
                ]
            };
        }

        // 3. Product Browsing Intent
        if (lower === "products" || lower === "all products" || lower.includes("view handicrafts") || lower.includes("product") || lower.includes("shop") || lower.includes("buy") || lower.includes("item") || lower.includes("craft") || lower.includes("art")) {
            // Check if they want all products
            if (lower === "products" || lower === "all products" || lower.includes("view handicrafts") || lower.includes("shop") || lower.includes("buy")) {
                return {
                    text: "Here is our handcrafted collection. Swipe to explore, or click to view details!",
                    products: knowledgeBase.products,
                    buttons: [
                        { label: "✈️ Explore Travel", action: "travel", type: "reply" }
                    ]
                };
            }
            return {
                text: "We offer authentic, handcrafted items made by 120+ artisans. What catches your eye?",
                buttons: [
                    { label: "🖼️ View All Products", action: "products", type: "reply" },
                    { label: "🎨 Paintings & Art", action: "painting", type: "reply" },
                    { label: "🎁 Gifts under ₹500", action: "500", type: "reply" }
                ]
            };
        }

        // 4. Specific Product Keyword Matching
        let matchedProducts = knowledgeBase.products.filter(p => p.keywords.some(k => lower.includes(k)));
        
        if (matchedProducts.length > 0) {
            let product = matchedProducts[0]; // Take top match for simplicity
            return {
                text: "Here’s a beautiful handcrafted piece we recommend:",
                product: product, // Pass product object for custom UI rendering
                buttons: [
                    { label: "💬 Enquire on WhatsApp", url: `${knowledgeBase.whatsapp}?text=Hi, I want to enquire about the ${product.name}`, type: "link" },
                    { label: "✨ See More Options", action: "product", type: "reply" }
                ]
            };
        }

        // 5. Greeting
        if (lower.match(/^(hi|hello|hey|greetings)/)) {
            return {
                text: "Hello there! How can I assist you with our artisan products or cultural travel experiences today?",
                buttons: [
                    { label: "🖼️ View Handicrafts", action: "product", type: "reply" },
                    { label: "✈️ Explore Travel", action: "travel", type: "reply" }
                ]
            };
        }

        // 6. Default Fallback
        return {
            text: "I'm here to help you find the perfect handcrafted piece or plan your cultural trip. What would you like to explore?",
            buttons: [
                { label: "🎁 Gifts under ₹500", action: "500", type: "reply" },
                { label: "🖼️ View Handicrafts", action: "product", type: "reply" },
                { label: "✈️ Explore Travel", action: "travel", type: "reply" },
                { label: "📞 Contact on WhatsApp", url: knowledgeBase.whatsapp, type: "link" }
            ]
        };
    }

    // --- 🖥️ UI RENDER FUNCTIONS ---
    
    function formatText(text) {
        return text.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>').replace(/\n/g, '<br>');
    }

    function appendMessage(sender, responseObj) {
        // If passing raw string for user message
        const isUser = sender === 'user';
        const text = isUser ? responseObj : responseObj.text;
        const buttons = isUser ? [] : (responseObj.buttons || []);
        
        let productsToRender = [];
        if (!isUser) {
            if (responseObj.products && Array.isArray(responseObj.products)) {
                productsToRender = responseObj.products;
            } else if (responseObj.product) {
                productsToRender = [responseObj.product];
            }
        }

        const msgDiv = document.createElement('div');
        msgDiv.classList.add('chat-msg', sender);
        msgDiv.innerHTML = formatText(text);

        // Render Product Cards if available
        if (productsToRender.length > 0) {
            const isSingle = productsToRender.length === 1;
            const containerClass = isSingle ? 'chat-product-card single' : 'chat-product-card';
            const wrapperHTML = isSingle ? '' : '<div class="chat-products-carousel">';
            const wrapperCloseHTML = isSingle ? '' : '</div>';
            
            let cardsHTML = productsToRender.map(product => `
                <div class="${containerClass}">
                    <img src="${product.image}" alt="${product.name}" class="chat-product-img" onerror="this.src='images/hero-bg.png'">
                    <div class="chat-product-info">
                        <h4 class="chat-product-name">${product.name}</h4>
                        <p class="chat-product-meta">${product.origin}</p>
                        <p class="chat-product-price">₹${product.price}</p>
                        <div class="chat-product-actions">
                            <a href="product.html?id=${product.id}" class="chat-product-btn chat-product-btn-primary">More Details</a>
                            <a href="${knowledgeBase.whatsapp}?text=Hi, I'm interested in the ${product.name}" target="_blank" class="chat-product-btn chat-product-btn-secondary">WhatsApp</a>
                        </div>
                    </div>
                </div>
            `).join('');

            msgDiv.innerHTML += wrapperHTML + cardsHTML + wrapperCloseHTML;
        }

        // Render Quick Replies
        if (buttons.length > 0) {
            const btnContainer = document.createElement('div');
            btnContainer.classList.add('quick-replies');
            
            buttons.forEach(btn => {
                const buttonEl = document.createElement('button');
                buttonEl.classList.add('quick-reply-btn');
                buttonEl.innerText = btn.label;
                
                buttonEl.onclick = () => {
                    if (btn.type === 'link') {
                        window.open(btn.url, '_blank');
                    } else if (btn.type === 'reply') {
                        handleUserInput(btn.action, btn.label); // Silently pass action, visually pass label
                    }
                    // Remove buttons to keep chat clean
                    btnContainer.style.opacity = '0';
                    setTimeout(() => btnContainer.remove(), 300);
                };
                btnContainer.appendChild(buttonEl);
            });
            msgDiv.appendChild(btnContainer);
        }

        // Insert before typing indicator
        chatBody.insertBefore(msgDiv, typingIndicator);
        scrollToBottom();
        
        // Reset inactivity timer when bot responds
        if (sender === 'bot') {
            resetInactivityTimer();
        }
    }

    function showTyping() {
        typingIndicator.style.display = 'flex';
        scrollToBottom();
    }

    function hideTyping() {
        typingIndicator.style.display = 'none';
    }

    function scrollToBottom() {
        chatBody.scrollTop = chatBody.scrollHeight;
    }

    // --- ⚙️ EVENT HANDLERS ---
    
    function handleUserInput(actionValue = null, displayLabel = null) {
        const text = actionValue || chatInput.value.trim();
        const display = displayLabel || text;
        if (!text) return;

        appendMessage('user', display);
        chatInput.value = '';
        clearTimeout(inactivityTimer); // Stop follow up while chatting

        showTyping();

        // Premium delay (600 - 1200ms) for realistic feel
        const delay = Math.floor(Math.random() * 600) + 600;
        
        setTimeout(() => {
            hideTyping();
            const response = getBotResponse(text);
            appendMessage('bot', response);
            // Play subtle sound here if desired
        }, delay);
    }

    function triggerWelcome() {
        if (hasGreeted) return;
        hasGreeted = true;
        showTyping();
        setTimeout(() => {
            hideTyping();
            appendMessage('bot', {
                text: "Hi! Looking for something handcrafted or planning a cultural trip?",
                buttons: [
                    { label: "🎁 Gift under ₹500", action: "500", type: "reply" },
                    { label: "🖼️ View Handicrafts", action: "products", type: "reply" },
                    { label: "✈️ Explore Travel", action: "travel", type: "reply" }
                ]
            });
        }, 1000);
    }

    function toggleChat() {
        isChatOpen = !isChatOpen;
        if (isChatOpen) {
            chatWindow.classList.add('active');
            badge.style.display = 'none'; // Hide badge when opened
            if (tooltip) tooltip.style.display = 'none';
            triggerWelcome();
            setTimeout(() => chatInput.focus(), 400);
        } else {
            chatWindow.classList.remove('active');
            clearTimeout(inactivityTimer);
        }
    }

    // --- 🌟 SMART BEHAVIORS ---

    // 1. Auto Popup After Delay
    setTimeout(() => {
        if (!isChatOpen && !hasGreeted) {
            badge.innerText = "1";
            badge.style.display = "flex";
            chatBtn.style.animation = "cb-bounce 1s"; // Grab attention
            
            // Optionally auto-open the chat window:
            // toggleChat(); 
        }
    }, 4000);

    // 2. Inactivity Follow Up
    function resetInactivityTimer() {
        clearTimeout(inactivityTimer);
        if (hasFollowedUp || !isChatOpen) return;
        
        inactivityTimer = setTimeout(() => {
            hasFollowedUp = true;
            showTyping();
            setTimeout(() => {
                hideTyping();
                appendMessage('bot', {
                    text: "Need help finding something special? Our team is available right now.",
                    buttons: [{ label: "💬 Talk to us on WhatsApp", url: knowledgeBase.whatsapp, type: "link" }]
                });
            }, 800);
        }, 30000); // 30 seconds of inactivity
    }

    // Listeners
    chatBtn.addEventListener('click', toggleChat);
    closeBtn.addEventListener('click', toggleChat);
    
    sendBtn.addEventListener('click', () => handleUserInput());
    chatInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') handleUserInput();
    });
    
    // Stop inactivity timer on typing
    chatInput.addEventListener('input', () => {
        clearTimeout(inactivityTimer);
    });
});
