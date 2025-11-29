function createMenu() {
    const menu = document.createElement('div');
    menu.className = 'menu';
    
    const heading = document.createElement('h1');
    heading.textContent = 'Our Menu';
    menu.appendChild(heading);
    
    const menuSections = [
        {
            title: 'Appetizers',
            items: [
                { name: 'Bruschetta', description: 'Toasted bread topped with tomatoes, garlic, and fresh basil', price: '$8' },
                { name: 'Antipasto Platter', description: 'Cured meats, cheeses, and marinated vegetables', price: '$14' },
                { name: 'Calamari', description: 'Crispy fried squid with marinara sauce', price: '$12' }
            ]
        },
        {
            title: 'Main Courses',
            items: [
                { name: 'Spaghetti Carbonara', description: 'Classic Roman pasta with eggs, cheese, pancetta, and black pepper', price: '$18' },
                { name: 'Chicken Parmigiana', description: 'Breaded chicken topped with tomato sauce and melted mozzarella', price: '$22' },
                { name: 'Osso Buco', description: 'Braised veal shanks with saffron risotto', price: '$28' },
                { name: 'Margherita Pizza', description: 'Wood-fired pizza with tomato, mozzarella, and basil', price: '$16' }
            ]
        },
        {
            title: 'Desserts',
            items: [
                { name: 'Tiramisu', description: 'Coffee-flavored Italian dessert', price: '$8' },
                { name: 'Panna Cotta', description: 'Sweet cream custard with berry sauce', price: '$7' },
                { name: 'Cannoli', description: 'Crispy pastry shells filled with sweet ricotta', price: '$6' }
            ]
        }
    ];
    
    menuSections.forEach(section => {
        const sectionElement = document.createElement('div');
        sectionElement.className = 'menu-section';
        
        const sectionTitle = document.createElement('h2');
        sectionTitle.textContent = section.title;
        sectionElement.appendChild(sectionTitle);
        
        section.items.forEach(item => {
            const itemElement = document.createElement('div');
            itemElement.className = 'menu-item';
            
            const itemHeader = document.createElement('div');
            itemHeader.className = 'menu-item-header';
            
            const itemName = document.createElement('h3');
            itemName.textContent = item.name;
            
            const itemPrice = document.createElement('span');
            itemPrice.className = 'price';
            itemPrice.textContent = item.price;
            
            itemHeader.appendChild(itemName);
            itemHeader.appendChild(itemPrice);
            
            const itemDescription = document.createElement('p');
            itemDescription.textContent = item.description;
            
            itemElement.appendChild(itemHeader);
            itemElement.appendChild(itemDescription);
            sectionElement.appendChild(itemElement);
        });
        
        menu.appendChild(sectionElement);
    });
    
    return menu;
}

export default createMenu;
