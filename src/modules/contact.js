function createContact() {
    const contact = document.createElement('div');
    contact.className = 'contact';
    
    const heading = document.createElement('h1');
    heading.textContent = 'Contact Us';
    contact.appendChild(heading);
    
    const contactInfo = document.createElement('div');
    contactInfo.className = 'contact-info';
    
    const address = document.createElement('div');
    address.className = 'contact-item';
    
    const addressTitle = document.createElement('h2');
    addressTitle.textContent = 'Address';
    
    const addressText = document.createElement('p');
    addressText.textContent = '123 Italian Way\nLittle Italy, NY 10001';
    
    address.appendChild(addressTitle);
    address.appendChild(addressText);
    
    const hours = document.createElement('div');
    hours.className = 'contact-item';
    
    const hoursTitle = document.createElement('h2');
    hoursTitle.textContent = 'Hours';
    
    const hoursText = document.createElement('p');
    hoursText.innerHTML = 'Monday - Thursday: 11:00 AM - 9:00 PM<br>Friday - Saturday: 11:00 AM - 10:00 PM<br>Sunday: 11:00 AM - 8:00 PM';
    
    hours.appendChild(hoursTitle);
    hours.appendChild(hoursText);
    
    const contactDetails = document.createElement('div');
    contactDetails.className = 'contact-item';
    
    const contactTitle = document.createElement('h2');
    contactTitle.textContent = 'Contact Details';
    
    const contactText = document.createElement('p');
    contactText.innerHTML = 'Phone: (555) 123-PASTA<br>Email: info@labellacucina.com<br>Fax: (555) 123-4567';
    
    contactDetails.appendChild(contactTitle);
    contactDetails.appendChild(contactText);
    
    contactInfo.appendChild(address);
    contactInfo.appendChild(hours);
    contactInfo.appendChild(contactDetails);
    
    contact.appendChild(contactInfo);
    
    const reservation = document.createElement('div');
    reservation.className = 'reservation';
    
    const reservationTitle = document.createElement('h2');
    reservationTitle.textContent = 'Make a Reservation';
    
    const reservationText = document.createElement('p');
    reservationText.textContent = 'Call us at (555) 123-PASTA to make a reservation, or use the form below:';
    
    const form = document.createElement('form');
    form.className = 'reservation-form';
    
    const formFields = [
        { type: 'text', name: 'name', placeholder: 'Your Name', required: true },
        { type: 'email', name: 'email', placeholder: 'Your Email', required: true },
        { type: 'tel', name: 'phone', placeholder: 'Your Phone', required: true },
        { type: 'date', name: 'date', required: true },
        { type: 'time', name: 'time', required: true },
        { type: 'number', name: 'guests', placeholder: 'Number of Guests', min: 1, max: 20, required: true }
    ];
    
    formFields.forEach(field => {
        const input = document.createElement('input');
        input.type = field.type;
        input.name = field.name;
        input.placeholder = field.placeholder;
        if (field.required) input.required = true;
        if (field.min) input.min = field.min;
        if (field.max) input.max = field.max;
        form.appendChild(input);
    });
    
    const submitButton = document.createElement('button');
    submitButton.type = 'submit';
    submitButton.textContent = 'Make Reservation';
    
    form.appendChild(submitButton);
    
    reservation.appendChild(reservationTitle);
    reservation.appendChild(reservationText);
    reservation.appendChild(form);
    
    contact.appendChild(reservation);
    
    return contact;
}

export default createContact;