import createHomepage from './modules/homepage.js';
import createMenu from './modules/menu.js';
import createAbout from './modules/about.js';
import createContact from './modules/contact.js';

console.log("Webpack is working! JavaScript is running successfully!");

function clearContent() {
    const content = document.getElementById('content');
    content.innerHTML = '';
}

function loadTab(tabName) {
    clearContent();
    const content = document.getElementById('content');
    
    switch(tabName) {
        case 'home':
            content.appendChild(createHomepage());
            break;
        case 'menu':
            content.appendChild(createMenu());
            break;
        case 'about':
            content.appendChild(createAbout());
            break;
        case 'contact':
            content.appendChild(createContact());
            break;
        default:
            content.appendChild(createHomepage());
    }
}

function setupTabListeners() {
    const tabButtons = document.querySelectorAll('.tab-button');
    
    tabButtons.forEach(button => {
        button.addEventListener('click', (e) => {
            const tabName = e.target.getAttribute('data-tab');
            loadTab(tabName);
            
            // Update active button state (optional visual feedback)
            tabButtons.forEach(btn => btn.classList.remove('active'));
            e.target.classList.add('active');
        });
    });
}

// Load the homepage when the DOM is fully loaded
document.addEventListener('DOMContentLoaded', () => {
    loadTab('home');
    setupTabListeners();
});

// Optional: Add some basic CSS for active button state
const style = document.createElement('style');
style.textContent = `
    .tab-button.active {
        background-color: #333;
        color: white;
    }
    
    .menu-item-header {
        display: flex;
        justify-content: space-between;
        align-items: center;
    }
    
    .price {
        font-weight: bold;
        color: #e74c3c;
    }
    
    .contact-item {
        margin-bottom: 2rem;
    }
    
    .reservation-form input {
        display: block;
        margin: 0.5rem 0;
        padding: 0.5rem;
        width: 100%;
        max-width: 300px;
    }
    
    .reservation-form button {
        background-color: #2c3e50;
        color: white;
        padding: 0.75rem 1.5rem;
        border: none;
        cursor: pointer;
        margin-top: 1rem;
    }
`;
document.head.appendChild(style);