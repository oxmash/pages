/*
 * ATTENTION: The "eval" devtool has been used (maybe by default in mode: "development").
 * This devtool is neither made for production nor for readable output files.
 * It uses "eval()" calls to create a separate source file in the browser devtools.
 * If you are trying to read the output file, select a different devtool (https://webpack.js.org/configuration/devtool/)
 * or disable the default devtool with "devtool: false".
 * If you are looking for production-ready output files, see mode: "production" (https://webpack.js.org/configuration/mode/).
 */
/******/ (() => { // webpackBootstrap
/******/ 	"use strict";
/******/ 	var __webpack_modules__ = ({

/***/ "./src/index.js":
/*!**********************!*\
  !*** ./src/index.js ***!
  \**********************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony import */ var _modules_homepage_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./modules/homepage.js */ \"./src/modules/homepage.js\");\n/* harmony import */ var _modules_menu_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./modules/menu.js */ \"./src/modules/menu.js\");\n/* harmony import */ var _modules_about_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./modules/about.js */ \"./src/modules/about.js\");\n/* harmony import */ var _modules_contact_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./modules/contact.js */ \"./src/modules/contact.js\");\n\n\n\n\n\nconsole.log(\"Webpack is working! JavaScript is running successfully!\");\n\nfunction clearContent() {\n    const content = document.getElementById('content');\n    content.innerHTML = '';\n}\n\nfunction loadTab(tabName) {\n    clearContent();\n    const content = document.getElementById('content');\n    \n    switch(tabName) {\n        case 'home':\n            content.appendChild((0,_modules_homepage_js__WEBPACK_IMPORTED_MODULE_0__[\"default\"])());\n            break;\n        case 'menu':\n            content.appendChild((0,_modules_menu_js__WEBPACK_IMPORTED_MODULE_1__[\"default\"])());\n            break;\n        case 'about':\n            content.appendChild((0,_modules_about_js__WEBPACK_IMPORTED_MODULE_2__[\"default\"])());\n            break;\n        case 'contact':\n            content.appendChild((0,_modules_contact_js__WEBPACK_IMPORTED_MODULE_3__[\"default\"])());\n            break;\n        default:\n            content.appendChild((0,_modules_homepage_js__WEBPACK_IMPORTED_MODULE_0__[\"default\"])());\n    }\n}\n\nfunction setupTabListeners() {\n    const tabButtons = document.querySelectorAll('.tab-button');\n    \n    tabButtons.forEach(button => {\n        button.addEventListener('click', (e) => {\n            const tabName = e.target.getAttribute('data-tab');\n            loadTab(tabName);\n            \n            // Update active button state (optional visual feedback)\n            tabButtons.forEach(btn => btn.classList.remove('active'));\n            e.target.classList.add('active');\n        });\n    });\n}\n\n// Load the homepage when the DOM is fully loaded\ndocument.addEventListener('DOMContentLoaded', () => {\n    loadTab('home');\n    setupTabListeners();\n});\n\n// Optional: Add some basic CSS for active button state\nconst style = document.createElement('style');\nstyle.textContent = `\n    .tab-button.active {\n        background-color: #333;\n        color: white;\n    }\n    \n    .menu-item-header {\n        display: flex;\n        justify-content: space-between;\n        align-items: center;\n    }\n    \n    .price {\n        font-weight: bold;\n        color: #e74c3c;\n    }\n    \n    .contact-item {\n        margin-bottom: 2rem;\n    }\n    \n    .reservation-form input {\n        display: block;\n        margin: 0.5rem 0;\n        padding: 0.5rem;\n        width: 100%;\n        max-width: 300px;\n    }\n    \n    .reservation-form button {\n        background-color: #2c3e50;\n        color: white;\n        padding: 0.75rem 1.5rem;\n        border: none;\n        cursor: pointer;\n        margin-top: 1rem;\n    }\n`;\ndocument.head.appendChild(style);\n\n//# sourceURL=webpack://restaurant/./src/index.js?\n}");

/***/ }),

/***/ "./src/modules/about.js":
/*!******************************!*\
  !*** ./src/modules/about.js ***!
  \******************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (__WEBPACK_DEFAULT_EXPORT__)\n/* harmony export */ });\nfunction createAbout() {\n    const about = document.createElement('div');\n    about.className = 'about';\n    \n    const heading = document.createElement('h1');\n    heading.textContent = 'About La Bella Cucina';\n    about.appendChild(heading);\n    \n    const story = document.createElement('div');\n    story.className = 'story';\n    \n    const storyText = document.createElement('p');\n    storyText.textContent = 'La Bella Cucina was founded in 1995 by Giovanni and Maria Moretti, who immigrated from Naples, Italy with a dream to share their family\\'s culinary traditions with their new community. What started as a small trattoria has grown into one of the city\\'s most beloved Italian restaurants.';\n    story.appendChild(storyText);\n    \n    const storyText2 = document.createElement('p');\n    storyText2.textContent = 'For over 25 years, we\\'ve been serving authentic Italian dishes made from recipes passed down through generations. Our commitment to quality and tradition has remained unchanged, even as our restaurant has grown.';\n    story.appendChild(storyText2);\n    \n    about.appendChild(story);\n    \n    const team = document.createElement('div');\n    team.className = 'team';\n    \n    const teamHeading = document.createElement('h2');\n    teamHeading.textContent = 'Meet Our Team';\n    team.appendChild(teamHeading);\n    \n    const teamMembers = [\n        { name: 'Giovanni Moretti', role: 'Executive Chef & Owner', bio: 'Born and raised in Naples, Giovanni brings 40 years of culinary expertise to our kitchen.' },\n        { name: 'Maria Moretti', role: 'Pastry Chef & Owner', bio: 'Maria\\'s desserts have been featured in numerous culinary magazines and are customer favorites.' },\n        { name: 'Marco Rossi', role: 'Head Chef', bio: 'Trained in Florence, Marco has been with La Bella Cucina for 15 years.' },\n        { name: 'Sophia Conti', role: 'Sommelier', bio: 'Sophia curates our extensive wine collection and ensures perfect pairings with every dish.' }\n    ];\n    \n    teamMembers.forEach(member => {\n        const memberElement = document.createElement('div');\n        memberElement.className = 'team-member';\n        \n        const memberName = document.createElement('h3');\n        memberName.textContent = member.name;\n        \n        const memberRole = document.createElement('p');\n        memberRole.className = 'role';\n        memberRole.textContent = member.role;\n        \n        const memberBio = document.createElement('p');\n        memberBio.textContent = member.bio;\n        \n        memberElement.appendChild(memberName);\n        memberElement.appendChild(memberRole);\n        memberElement.appendChild(memberBio);\n        team.appendChild(memberElement);\n    });\n    \n    about.appendChild(team);\n    \n    return about;\n}\n\n/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (createAbout);\n\n//# sourceURL=webpack://restaurant/./src/modules/about.js?\n}");

/***/ }),

/***/ "./src/modules/contact.js":
/*!********************************!*\
  !*** ./src/modules/contact.js ***!
  \********************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (__WEBPACK_DEFAULT_EXPORT__)\n/* harmony export */ });\nfunction createContact() {\n    const contact = document.createElement('div');\n    contact.className = 'contact';\n    \n    const heading = document.createElement('h1');\n    heading.textContent = 'Contact Us';\n    contact.appendChild(heading);\n    \n    const contactInfo = document.createElement('div');\n    contactInfo.className = 'contact-info';\n    \n    const address = document.createElement('div');\n    address.className = 'contact-item';\n    \n    const addressTitle = document.createElement('h2');\n    addressTitle.textContent = 'Address';\n    \n    const addressText = document.createElement('p');\n    addressText.textContent = '123 Italian Way\\nLittle Italy, NY 10001';\n    \n    address.appendChild(addressTitle);\n    address.appendChild(addressText);\n    \n    const hours = document.createElement('div');\n    hours.className = 'contact-item';\n    \n    const hoursTitle = document.createElement('h2');\n    hoursTitle.textContent = 'Hours';\n    \n    const hoursText = document.createElement('p');\n    hoursText.innerHTML = 'Monday - Thursday: 11:00 AM - 9:00 PM<br>Friday - Saturday: 11:00 AM - 10:00 PM<br>Sunday: 11:00 AM - 8:00 PM';\n    \n    hours.appendChild(hoursTitle);\n    hours.appendChild(hoursText);\n    \n    const contactDetails = document.createElement('div');\n    contactDetails.className = 'contact-item';\n    \n    const contactTitle = document.createElement('h2');\n    contactTitle.textContent = 'Contact Details';\n    \n    const contactText = document.createElement('p');\n    contactText.innerHTML = 'Phone: (555) 123-PASTA<br>Email: info@labellacucina.com<br>Fax: (555) 123-4567';\n    \n    contactDetails.appendChild(contactTitle);\n    contactDetails.appendChild(contactText);\n    \n    contactInfo.appendChild(address);\n    contactInfo.appendChild(hours);\n    contactInfo.appendChild(contactDetails);\n    \n    contact.appendChild(contactInfo);\n    \n    const reservation = document.createElement('div');\n    reservation.className = 'reservation';\n    \n    const reservationTitle = document.createElement('h2');\n    reservationTitle.textContent = 'Make a Reservation';\n    \n    const reservationText = document.createElement('p');\n    reservationText.textContent = 'Call us at (555) 123-PASTA to make a reservation, or use the form below:';\n    \n    const form = document.createElement('form');\n    form.className = 'reservation-form';\n    \n    const formFields = [\n        { type: 'text', name: 'name', placeholder: 'Your Name', required: true },\n        { type: 'email', name: 'email', placeholder: 'Your Email', required: true },\n        { type: 'tel', name: 'phone', placeholder: 'Your Phone', required: true },\n        { type: 'date', name: 'date', required: true },\n        { type: 'time', name: 'time', required: true },\n        { type: 'number', name: 'guests', placeholder: 'Number of Guests', min: 1, max: 20, required: true }\n    ];\n    \n    formFields.forEach(field => {\n        const input = document.createElement('input');\n        input.type = field.type;\n        input.name = field.name;\n        input.placeholder = field.placeholder;\n        if (field.required) input.required = true;\n        if (field.min) input.min = field.min;\n        if (field.max) input.max = field.max;\n        form.appendChild(input);\n    });\n    \n    const submitButton = document.createElement('button');\n    submitButton.type = 'submit';\n    submitButton.textContent = 'Make Reservation';\n    \n    form.appendChild(submitButton);\n    \n    reservation.appendChild(reservationTitle);\n    reservation.appendChild(reservationText);\n    reservation.appendChild(form);\n    \n    contact.appendChild(reservation);\n    \n    return contact;\n}\n\n/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (createContact);\n\n//# sourceURL=webpack://restaurant/./src/modules/contact.js?\n}");

/***/ }),

/***/ "./src/modules/homepage.js":
/*!*********************************!*\
  !*** ./src/modules/homepage.js ***!
  \*********************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (__WEBPACK_DEFAULT_EXPORT__)\n/* harmony export */ });\nfunction createHomepage() {\n    // Create homepage container\n    const homepage = document.createElement('div');\n    homepage.className = 'homepage';\n    \n    // Create hero section\n    const heroSection = document.createElement('div');\n    heroSection.className = 'hero-section';\n    \n    const heading = document.createElement('h1');\n    heading.textContent = 'Welcome to La Bella Cucina';\n    \n    const tagline = document.createElement('p');\n    tagline.className = 'tagline';\n    tagline.textContent = 'Where Tradition Meets Taste';\n    \n    heroSection.appendChild(heading);\n    heroSection.appendChild(tagline);\n    \n    // Create restaurant image\n    const imageContainer = document.createElement('div');\n    imageContainer.className = 'restaurant-image';\n    \n    const image = document.createElement('img');\n    image.src = 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80';\n    image.alt = 'Elegant restaurant interior';\n    image.width = 600;\n    image.height = 400;\n    \n    imageContainer.appendChild(image);\n    \n    // Create about text section\n    const aboutText = document.createElement('div');\n    aboutText.className = 'about-text';\n    \n    const subheading = document.createElement('h2');\n    subheading.textContent = 'Experience the Authentic Taste of Italy';\n    \n    const paragraph1 = document.createElement('p');\n    paragraph1.textContent = 'At La Bella Cucina, we bring the heart and soul of Italian cuisine to your table. Our chefs use only the finest ingredients, imported directly from Italy, to create dishes that will transport you to the sun-kissed hills of Tuscany.';\n    \n    const paragraph2 = document.createElement('p');\n    paragraph2.textContent = 'Founded in 1995 by the Moretti family, our restaurant has been serving authentic Italian recipes passed down through generations. Every dish tells a story of tradition, passion, and love for food.';\n    \n    const whyHeading = document.createElement('h3');\n    whyHeading.textContent = 'Why Choose Us?';\n    \n    const featuresList = document.createElement('ul');\n    const features = [\n        'Fresh, locally-sourced ingredients',\n        'Handmade pasta daily',\n        'Extensive wine selection from Italian vineyards',\n        'Warm, family-friendly atmosphere',\n        'Expert chefs with decades of experience'\n    ];\n    \n    features.forEach(feature => {\n        const listItem = document.createElement('li');\n        listItem.textContent = feature;\n        featuresList.appendChild(listItem);\n    });\n    \n    // Create hours and location section\n    const hoursLocation = document.createElement('div');\n    hoursLocation.className = 'hours-location';\n    \n    const visitHeading = document.createElement('h3');\n    visitHeading.textContent = 'Visit Us Today';\n    \n    const hours = document.createElement('p');\n    hours.innerHTML = '<strong>Hours:</strong> Monday-Sunday: 11:00 AM - 10:00 PM';\n    \n    const address = document.createElement('p');\n    address.innerHTML = '<strong>Address:</strong> 123 Italian Way, Little Italy, NY 10001';\n    \n    const phone = document.createElement('p');\n    phone.innerHTML = '<strong>Phone:</strong> (555) 123-PASTA';\n    \n    hoursLocation.appendChild(visitHeading);\n    hoursLocation.appendChild(hours);\n    hoursLocation.appendChild(address);\n    hoursLocation.appendChild(phone);\n    \n    // Assemble the about text section\n    aboutText.appendChild(subheading);\n    aboutText.appendChild(paragraph1);\n    aboutText.appendChild(paragraph2);\n    aboutText.appendChild(whyHeading);\n    aboutText.appendChild(featuresList);\n    aboutText.appendChild(hoursLocation);\n    \n    // Assemble the entire homepage\n    homepage.appendChild(heroSection);\n    homepage.appendChild(imageContainer);\n    homepage.appendChild(aboutText);\n    \n    return homepage;\n}\n\n/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (createHomepage);\n\n\n//# sourceURL=webpack://restaurant/./src/modules/homepage.js?\n}");

/***/ }),

/***/ "./src/modules/menu.js":
/*!*****************************!*\
  !*** ./src/modules/menu.js ***!
  \*****************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (__WEBPACK_DEFAULT_EXPORT__)\n/* harmony export */ });\nfunction createMenu() {\n    const menu = document.createElement('div');\n    menu.className = 'menu';\n    \n    const heading = document.createElement('h1');\n    heading.textContent = 'Our Menu';\n    menu.appendChild(heading);\n    \n    const menuSections = [\n        {\n            title: 'Appetizers',\n            items: [\n                { name: 'Bruschetta', description: 'Toasted bread topped with tomatoes, garlic, and fresh basil', price: '$8' },\n                { name: 'Antipasto Platter', description: 'Cured meats, cheeses, and marinated vegetables', price: '$14' },\n                { name: 'Calamari', description: 'Crispy fried squid with marinara sauce', price: '$12' }\n            ]\n        },\n        {\n            title: 'Main Courses',\n            items: [\n                { name: 'Spaghetti Carbonara', description: 'Classic Roman pasta with eggs, cheese, pancetta, and black pepper', price: '$18' },\n                { name: 'Chicken Parmigiana', description: 'Breaded chicken topped with tomato sauce and melted mozzarella', price: '$22' },\n                { name: 'Osso Buco', description: 'Braised veal shanks with saffron risotto', price: '$28' },\n                { name: 'Margherita Pizza', description: 'Wood-fired pizza with tomato, mozzarella, and basil', price: '$16' }\n            ]\n        },\n        {\n            title: 'Desserts',\n            items: [\n                { name: 'Tiramisu', description: 'Coffee-flavored Italian dessert', price: '$8' },\n                { name: 'Panna Cotta', description: 'Sweet cream custard with berry sauce', price: '$7' },\n                { name: 'Cannoli', description: 'Crispy pastry shells filled with sweet ricotta', price: '$6' }\n            ]\n        }\n    ];\n    \n    menuSections.forEach(section => {\n        const sectionElement = document.createElement('div');\n        sectionElement.className = 'menu-section';\n        \n        const sectionTitle = document.createElement('h2');\n        sectionTitle.textContent = section.title;\n        sectionElement.appendChild(sectionTitle);\n        \n        section.items.forEach(item => {\n            const itemElement = document.createElement('div');\n            itemElement.className = 'menu-item';\n            \n            const itemHeader = document.createElement('div');\n            itemHeader.className = 'menu-item-header';\n            \n            const itemName = document.createElement('h3');\n            itemName.textContent = item.name;\n            \n            const itemPrice = document.createElement('span');\n            itemPrice.className = 'price';\n            itemPrice.textContent = item.price;\n            \n            itemHeader.appendChild(itemName);\n            itemHeader.appendChild(itemPrice);\n            \n            const itemDescription = document.createElement('p');\n            itemDescription.textContent = item.description;\n            \n            itemElement.appendChild(itemHeader);\n            itemElement.appendChild(itemDescription);\n            sectionElement.appendChild(itemElement);\n        });\n        \n        menu.appendChild(sectionElement);\n    });\n    \n    return menu;\n}\n\n/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (createMenu);\n\n\n//# sourceURL=webpack://restaurant/./src/modules/menu.js?\n}");

/***/ })

/******/ 	});
/************************************************************************/
/******/ 	// The module cache
/******/ 	var __webpack_module_cache__ = {};
/******/ 	
/******/ 	// The require function
/******/ 	function __webpack_require__(moduleId) {
/******/ 		// Check if module is in cache
/******/ 		var cachedModule = __webpack_module_cache__[moduleId];
/******/ 		if (cachedModule !== undefined) {
/******/ 			return cachedModule.exports;
/******/ 		}
/******/ 		// Create a new module (and put it into the cache)
/******/ 		var module = __webpack_module_cache__[moduleId] = {
/******/ 			// no module.id needed
/******/ 			// no module.loaded needed
/******/ 			exports: {}
/******/ 		};
/******/ 	
/******/ 		// Execute the module function
/******/ 		__webpack_modules__[moduleId](module, module.exports, __webpack_require__);
/******/ 	
/******/ 		// Return the exports of the module
/******/ 		return module.exports;
/******/ 	}
/******/ 	
/************************************************************************/
/******/ 	/* webpack/runtime/define property getters */
/******/ 	(() => {
/******/ 		// define getter functions for harmony exports
/******/ 		__webpack_require__.d = (exports, definition) => {
/******/ 			for(var key in definition) {
/******/ 				if(__webpack_require__.o(definition, key) && !__webpack_require__.o(exports, key)) {
/******/ 					Object.defineProperty(exports, key, { enumerable: true, get: definition[key] });
/******/ 				}
/******/ 			}
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/hasOwnProperty shorthand */
/******/ 	(() => {
/******/ 		__webpack_require__.o = (obj, prop) => (Object.prototype.hasOwnProperty.call(obj, prop))
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/make namespace object */
/******/ 	(() => {
/******/ 		// define __esModule on exports
/******/ 		__webpack_require__.r = (exports) => {
/******/ 			if(typeof Symbol !== 'undefined' && Symbol.toStringTag) {
/******/ 				Object.defineProperty(exports, Symbol.toStringTag, { value: 'Module' });
/******/ 			}
/******/ 			Object.defineProperty(exports, '__esModule', { value: true });
/******/ 		};
/******/ 	})();
/******/ 	
/************************************************************************/
/******/ 	
/******/ 	// startup
/******/ 	// Load entry module and return exports
/******/ 	// This entry module can't be inlined because the eval devtool is used.
/******/ 	var __webpack_exports__ = __webpack_require__("./src/index.js");
/******/ 	
/******/ })()
;