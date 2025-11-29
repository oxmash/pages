function createHomepage() {
    // Create homepage container
    const homepage = document.createElement('div');
    homepage.className = 'homepage';
    
    // Create hero section
    const heroSection = document.createElement('div');
    heroSection.className = 'hero-section';
    
    const heading = document.createElement('h1');
    heading.textContent = 'Welcome to La Bella Cucina';
    
    const tagline = document.createElement('p');
    tagline.className = 'tagline';
    tagline.textContent = 'Where Tradition Meets Taste';
    
    heroSection.appendChild(heading);
    heroSection.appendChild(tagline);
    
    // Create restaurant image
    const imageContainer = document.createElement('div');
    imageContainer.className = 'restaurant-image';
    
    const image = document.createElement('img');
    image.src = 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80';
    image.alt = 'Elegant restaurant interior';
    image.width = 600;
    image.height = 400;
    
    imageContainer.appendChild(image);
    
    // Create about text section
    const aboutText = document.createElement('div');
    aboutText.className = 'about-text';
    
    const subheading = document.createElement('h2');
    subheading.textContent = 'Experience the Authentic Taste of Italy';
    
    const paragraph1 = document.createElement('p');
    paragraph1.textContent = 'At La Bella Cucina, we bring the heart and soul of Italian cuisine to your table. Our chefs use only the finest ingredients, imported directly from Italy, to create dishes that will transport you to the sun-kissed hills of Tuscany.';
    
    const paragraph2 = document.createElement('p');
    paragraph2.textContent = 'Founded in 1995 by the Moretti family, our restaurant has been serving authentic Italian recipes passed down through generations. Every dish tells a story of tradition, passion, and love for food.';
    
    const whyHeading = document.createElement('h3');
    whyHeading.textContent = 'Why Choose Us?';
    
    const featuresList = document.createElement('ul');
    const features = [
        'Fresh, locally-sourced ingredients',
        'Handmade pasta daily',
        'Extensive wine selection from Italian vineyards',
        'Warm, family-friendly atmosphere',
        'Expert chefs with decades of experience'
    ];
    
    features.forEach(feature => {
        const listItem = document.createElement('li');
        listItem.textContent = feature;
        featuresList.appendChild(listItem);
    });
    
    // Create hours and location section
    const hoursLocation = document.createElement('div');
    hoursLocation.className = 'hours-location';
    
    const visitHeading = document.createElement('h3');
    visitHeading.textContent = 'Visit Us Today';
    
    const hours = document.createElement('p');
    hours.innerHTML = '<strong>Hours:</strong> Monday-Sunday: 11:00 AM - 10:00 PM';
    
    const address = document.createElement('p');
    address.innerHTML = '<strong>Address:</strong> 123 Italian Way, Little Italy, NY 10001';
    
    const phone = document.createElement('p');
    phone.innerHTML = '<strong>Phone:</strong> (555) 123-PASTA';
    
    hoursLocation.appendChild(visitHeading);
    hoursLocation.appendChild(hours);
    hoursLocation.appendChild(address);
    hoursLocation.appendChild(phone);
    
    // Assemble the about text section
    aboutText.appendChild(subheading);
    aboutText.appendChild(paragraph1);
    aboutText.appendChild(paragraph2);
    aboutText.appendChild(whyHeading);
    aboutText.appendChild(featuresList);
    aboutText.appendChild(hoursLocation);
    
    // Assemble the entire homepage
    homepage.appendChild(heroSection);
    homepage.appendChild(imageContainer);
    homepage.appendChild(aboutText);
    
    return homepage;
}

export default createHomepage;
