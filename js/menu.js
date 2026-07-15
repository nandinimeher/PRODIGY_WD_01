// ================================
// THE SPICE ROUTE - MENU SYSTEM
// ================================

const menuItems = [

{
    name: "Plain Naan",
    category: "breads",
    image: "images/plainnaan.jpeg",
    description: "Soft, freshly baked traditional naan cooked in a clay tandoor.",
    price: 40,
    oldPrice: 75,
    rating: 4.9,
    reviews: 186,
    badge: "Primary"
},

{
    name: "Butter Naan",
    category: "breads",
    image: "images/butternaan.jpeg",
    description: "Soft tandoor baked naan brushed with butter.",
    price: 45,
    oldPrice: 75,
    rating: 4.8,
    reviews: 186,
    badge: "Best Seller"
},

{
    name: "Garlic Naan",
    category: "breads",
    image: "images/garlicnaan.jpeg",
    description: "Naan topped with fresh garlic and coriander.",
    price: 55,
    oldPrice: 85,
    rating: 4.9,
    reviews: 245,
    badge: "Popular"
},

{
    name: "Tandoori Roti",
    category: "breads",
    image: "images/tandooriroti.jpeg",
    description: "Whole wheat bread baked in a clay oven.",
    price: 35,
    oldPrice: 45,
    rating: 4.7,
    reviews: 152,
    badge: "Fresh"
},

{
    name: "Stuffed Kulcha",
    category: "breads",
    image: "images/masalakulcha.jpeg",
    description: "Soft kulcha stuffed with spicy potato filling.",
    price: 60,
    oldPrice: 110,
    rating: 4.9,
    reviews: 167,
    badge: "New"
},

{
    name: "Paneer Pakoda",
    category: "veg-starters",
    image: "images/paneerpakoda.jpeg",
    description: "Crispy gram flour coated cottage cheese fritters served hot.",
    price: 180,
    oldPrice: 75,
    rating: 4.8,
    reviews: 186,
    badge: "Best Seller"
},

{
    name: "Corn Crispy",
    category: "veg-starters",
    image: "images/corncrispy.jpeg",
    description: "Golden fried sweet corn tossed with flavorful herbs and spices.",
    price:160,
    oldPrice: 120,
    rating: 4.8,
    reviews: 186,
    badge: "Excellent"
},

{
    name: "Paneer 65",
    category: "veg-starters",
    image: "images/paneer65.jpeg",
    description: "Crispy paneer cubes tossed in spicy South Indian style seasoning.",
    price:270,
    oldPrice: 230,
    rating: 4.8,
    reviews: 186,
    badge: "Chef's Recommendation"
},

{
    name: "Baby Corn Chilli",
    category: "veg-starters",
    image: "images/babycornchilli.jpeg",
    description: "Crispy baby corn stir-fried with onions, peppers, and spicy sauces.",
    price:240,
    oldPrice: 200,
    rating: 4.8,
    reviews: 186,
    badge: "New"
},

{
    name: "Mushroom Chilli",
    category: "veg-starters",
    image: "images/mushroomchilli.jpeg",
    description: "Juicy mushrooms cooked with garlic, peppers, and Indo-Chinese spices.",
    price:250,
    oldPrice: 250,
    rating: 4.8,
    reviews: 186,
    badge: "Popular"
},

{
    name: "Veg Hakka Noodles",
    category: "veg-starters",
    image: "images/hakkanoodles.jpeg",
    description: "Stir-fried noodles tossed with fresh vegetables and savory sauces.",
    price:160,
    oldPrice: 120,
    rating: 4.8,
    reviews: 186,
    badge: "Excellent"
},

{
    name: "Chicken Lollipop",
    category: "nonveg-starters",
    image: "images/tandoori chicken.jpg",
    description: "Crispy fried chicken wings coated in a spicy flavorful marinade.",
    price:280,
    oldPrice: 250,
    rating: 4.8,
    reviews: 186,
    badge: "Good"
},

{
    name: "Chicken Chilli",
    category: "nonveg-starters",
    image: "images/chickenchilli.jpeg",
    description: "Tender chicken cooked with onions, capsicum, and spicy chili sauce.",
    price:250,
    oldPrice: 230,
    rating: 4.8,
    reviews: 186,
    badge: "Excellent"
},

{
    name: "Egg Chowmein",
    category: "nonveg-starters",
    image: "images/eggchowmin.jpeg",
    description: "Classic stir-fried noodles mixed with eggs and fresh vegetables.",
    price:160,
    oldPrice: 120,
    rating: 4.8,
    reviews: 186,
    badge: "Primary"
},

{
    name: "Chicken Chowmin",
    category: "nonveg-starters",
    image: "images/chickenchowmin.jpeg",
    description: "Hakka noodles stir-fried with juicy chicken and colorful vegetables.",
    price:180,
    oldPrice: 140,
    rating: 4.8,
    reviews: 186,
    badge: "Popular"
},

{
    name: "Dragon Chicken Boneless",
    category: "nonveg-starters",
    image: "images/dragonchicken.jpeg",
    description: "Hakka noodles stir-fried with juicy chicken and colorful vegetables.",
    price:270,
    oldPrice: 250,
    rating: 4.8,
    reviews: 186,
    badge: "Chef's Recommendation"
},

{
    name: "Chicken Pakoda",
    category: "nonveg-starters",
    image: "images/chickenpakoda.jpeg",
    description: "Crunchy chicken fritters marinated with aromatic Indian spices.",
    price:230,
    oldPrice: 200,
    rating: 4.8,
    reviews: 186,
    badge: "Excellent"
},

{
    name: "Paneer Tikka Biryani",
    category: "biryani",
    image: "images/paneerbiryani.jpeg",
    description: "Fragrant basmati rice layered with smoky paneer tikka and spices.",
    price:250,
    oldPrice: 200,
    rating: 4.8,
    reviews: 186,
    badge: "Excellent"
},

{
    name: "Veg Dum Biryani",
    category: "biryani",
    image: "images/vegbiryani.jpeg",
    description: "Traditional dum-cooked basmati rice with mixed vegetables and herbs.",
    price:150,
    oldPrice: 120,
    rating: 4.8,
    reviews: 186,
    badge: "Primary"
},

{
    name: "Mushroom Biryani",
    category: "biryani",
    image: "images/mushroombiryani.jpeg",
    description: "Flavorful basmati rice cooked with mushrooms and aromatic spices.",
    price:180,
    oldPrice: 150,
    rating: 4.9,
    reviews: 186,
    badge: "Popular"
},

{
    name: "Chicken Dum Biryani",
    category: "biryani",
    image: "images/biryani.jpg",
    description: "Authentic dum biryani with tender chicken and fragrant basmati rice.",
    price:210,
    oldPrice: 180,
    rating: 4.7,
    reviews: 186,
    badge: "Chef's Recommendation"
},

{
    name: "Mutton Dum Biryani",
    category: "biryani",
    image: "images/muttonbiryani.jpeg",
    description: "Slow-cooked basmati rice layered with succulent spiced mutton pieces.",
    price:270,
    oldPrice: 250,
    rating: 4.6,
    reviews: 186,
    badge: "Excellent"
},

{
    name: "Plain Rice",
    category: "rice",
    image: "images/plainrice.jpeg",
    description: "Steamed premium basmati rice served fresh and fluffy.",
    price:100,
    oldPrice: 80,
    rating: 4.9,
    reviews: 186,
    badge: "Primary"
},

{
    name: "Jeera Rice",
    category: "rice",
    image: "images/jeerarice.jpeg",
    description: "Fragrant basmati rice tempered with roasted cumin and ghee.",
    price:120,
    oldPrice: 100,
    rating: 4.4,
    reviews: 186,
    badge: "Excellent"
},

{
    name: "Veg Fried Rice",
    category: "rice",
    image: "images/vegfriedrice.jpeg",
    description: "Classic fried rice tossed with fresh vegetables and light seasoning.",
    price:150,
    oldPrice: 120,
    rating: 4.6,
    reviews: 186,
    badge: "Excellent"
},

{
    name: "Veg Schezwan Fried Rice",
    category: "rice",
    image: "images/vegrice.jpeg",
    description: "Spicy fried rice cooked with vegetables and Schezwan sauce.",
    price:170,
    oldPrice: 150,
    rating: 4.9,
    reviews: 186,
    badge: "Popular"
},

{
    name: "Chicken Fried Rice",
    category: "rice",
    image: "images/chickenfriedrice.jpeg",
    description: "Stir-fried rice mixed with juicy chicken and fresh vegetables.",
    price:200,
    oldPrice: 180,
    rating: 4.8,
    reviews: 186,
    badge: "New"
},

{
    name: "Chicken Schezwan Fried Rice",
    category: "rice",
    image: "images/chickenrice.jpeg",
    description: "Spicy Schezwan fried rice loaded with tender chicken pieces.",
    price:220,
    oldPrice: 200,
    rating: 4.7,
    reviews: 186,
    badge: "New"
},

{
    name: "Dal Tadka",
    category: "veg-main-course",
    image: "images/daltadka.jpeg",
    description: "Yellow lentils tempered with garlic, cumin, and aromatic spices.",
    price:120,
    oldPrice: 100,
    rating: 4.9,
    reviews: 186,
    badge: "Primary"
},

{
    name: "Dal Makhni",
    category: "veg-main-course",
    image: "images/dalmakhni.jpeg",
    description: "Creamy black lentils slow-cooked with butter and rich spices.",
    price:130,
    oldPrice: 110,
    rating: 4.8,
    reviews: 186,
    badge: "Chef's Recommendation"
},

{
    name: "Paneer Butter Masala",
    category: "veg-main-course",
    image: "images/paneermasala.jpeg",
    description: "Soft paneer cubes cooked in a creamy tomato butter gravy.",
    price:220,
    oldPrice: 200,
    rating: 4.9,
    reviews: 186,
    badge: "Excellent"
},

{
    name: "Mix Veg",
    category: "veg-main-course",
    image: "images/mixveg.jpeg",
    description: "Seasonal vegetables cooked together in a mildly spiced curry.",
    price:180,
    oldPrice: 150,
    rating: 4.7,
    reviews: 186,
    badge: "Popular"
},

{
    name: "Mushroom Masala",
    category: "veg-main-course",
    image: "images/mushroommasala.jpeg",
    description: "Fresh mushrooms simmered in a rich onion tomato masala gravy.",
    price:240,
    oldPrice: 220,
    rating: 4.9,
    reviews: 186,
    badge: "Popular"
},

{
    name: "Aloo Jeera",
    category: "veg-main-course",
    image: "images/aloojeera.jpeg",
    description: "Potatoes sautéed with roasted cumin, herbs, and Indian spices.",
    price:140,
    oldPrice: 120,
    rating: 4.8,
    reviews: 186,
    badge: "Excellent"
},

{
    name: "Malai Kofta",
    category: "veg-main-course",
    image: "images/malaikofta.jpeg",
    description: "Soft cottage cheese dumplings served in a creamy rich gravy.",
    price:170,
    oldPrice: 150,
    rating: 4.7,
    reviews: 186,
    badge: "Excellent"
},

{
    name: "Pav Bhaji",
    category: "fast-food",
    image: "images/pav bhaji.jpg",
    description: "Spiced mashed vegetable curry served with butter-toasted pav.",
    price:150,
    oldPrice: 130,
    rating: 4.7,
    reviews: 186,
    badge: "Excellent"
},

{
    name: "Chole Bhature",
    category: "fast-food",
    image: "images/chole bhature.jpg",
    description: "Fluffy bhature served with spicy Punjabi chickpea curry.",
    price:100,
    oldPrice: 80,
    rating: 4.8,
    reviews: 186,
    badge: "Popular"
},

{
    name: "Steam Momo",
    category: "fast-food",
    image: "images/momos.jpg",
    description: "Soft steamed dumplings filled with flavorful vegetable stuffing.",
    price:80,
    oldPrice: 50,
    rating: 4.9,
    reviews: 186,
    badge: "Primary"
},

{
    name: "Fried Momo",
    category: "fast-food",
    image: "images/friedmomo.jpeg",
    description: "Golden fried momos served crispy with spicy dipping sauce.",
    price:100,
    oldPrice: 80,
    rating: 4.6,
    reviews: 186,
    badge: "Excellent"
},

{
    name: "Kurkure Momo",
    category: "fast-food",
    image: "images/kurkuremomo.jpeg",
    description: "Extra crispy fried momos tossed in flavorful seasonings.",
    price:120,
    oldPrice: 100,
    rating: 4.5,
    reviews: 186,
    badge: "Popular"
},

{
    name: "Masala Dosa",
    category: "fast-food",
    image: "images/dosa.jpg",
    description: "Crispy South Indian dosa filled with spiced potato masala.",
    price:110,
    oldPrice: 100,
    rating: 4.9,
    reviews: 186,
    badge: "Primary"
},

{
    name: "Samosa",
    category: "fast-food",
    image: "images/samosa.jpg",
    description: "Golden crispy pastry filled with spicy potato and peas.",
    price:20,
    oldPrice: 15,
    rating: 4.9,
    reviews: 186,
    badge: "Primary"
},

{
    name: "Vada Pav",
    category: "fast-food",
    image: "images/mumbai-vada-pav.jpg",
    description: "Mumbai's favorite spicy potato fritter served inside a soft bun.",
    price:30,
    oldPrice: 20,
    rating: 4.9,
    reviews: 186,
    badge: "Excellent"
},

{
    name: "Water Bottle",
    category: "beverages",
    image: "images/water.jpeg",
    description: "Packaged drinking water served chilled.",
    price:25,
    oldPrice: 20,
    rating: 5,
    reviews: 186,
    badge: "Primary"
},

{
    name: "Tea",
    category: "beverages",
    image: "images/tea.jpeg",
    description: "Freshly brewed Indian tea with rich aroma and flavor.",
    price:30,
    oldPrice: 20,
    rating: 4.9,
    reviews: 186,
    badge: "Excellent"
},

{
    name: "Coffee",
    category: "beverages",
    image: "images/coffee.jpeg",
    description: "Hot freshly brewed coffee prepared with premium coffee beans.",
    price:50,
    oldPrice: 30,
    rating: 4.7,
    reviews: 186,
    badge: "Excellent"
},

{
    name: "Masala Cold Drink",
    category: "beverages",
    image: "images/masalacoke.jpeg",
    description: "Refreshing chilled soft drink served with a tangy masala twist.",
    price:40,
    oldPrice: 20,
    rating: 4.8,
    reviews: 186,
    badge: "Chef's Recommendation"
},

{
    name: "Lassi",
    category: "beverages",
    image: "images/lassi.jpeg",
    description: "Traditional creamy yogurt drink served sweet and refreshing.",
    price:60,
    oldPrice: 50,
    rating: 4.9,
    reviews: 186,
    badge: "Popular"
},

{
    name: "Vanilla Ice Cream",
    category: "desserts",
    image: "images/vanilla.jpeg",
    description: "Creamy vanilla ice cream with a smooth rich flavor.",
    price:100,
    oldPrice: 70,
    rating: 4.9,
    reviews: 186,
    badge: "Popular"
},

{
    name: "Butterscotch Ice Cream",
    category: "desserts",
    image: "images/butterscotch.jpeg",
    description: "Classic butterscotch ice cream loaded with crunchy caramel bits.",
    price:110,
    oldPrice: 90,
    rating: 4.7,
    reviews: 186,
    badge: "Excellent"
},

{
    name: "Black Currant Ice Cream",
    category: "desserts",
    image: "images/blackcurrant.jpeg",
    description: "Rich and creamy black currant flavored ice cream.",
    price:150,
    oldPrice: 120,
    rating: 4.8,
    reviews: 186,
    badge: "Popular"
}

];

const menuContainer = document.getElementById("menuContainer");

let currentCategory = "all";
let showAllItems = false;

function displayMenu(items) {

    menuContainer.innerHTML = "";

    const visibleItems =
    currentCategory === "all" && !showAllItems
        ? items.slice(0, 6)
        : items;

visibleItems.forEach(item => {

        menuContainer.innerHTML += `

        <div class="food-grid-card">

            <div class="card-image-wrapper">

                <span class="status-badge">${item.badge}</span>

                <img src="${item.image}" alt="${item.name}">

            </div>

            <div class="card-details-content">

                <span class="food-category-label">${item.category}</span>

                <h3 class="food-item-title">${item.name}</h3>

                <p class="food-item-desc">${item.description}</p>

                <div class="card-footer-pricing">

                    <div class="price-block">

                        <div>

                            <span class="current-price">₹${item.price}</span>

                            <span class="old-price">₹${item.oldPrice}</span>

                        </div>

                        <div class="rating-stars">

                            ★ ${item.rating}

                            <span class="rating-count">(${item.reviews})</span>

                        </div>

                    </div>

                    <button class="add-to-cart-circle">+</button>

                </div>

            </div>

        </div>

        `;

    });

if (currentCategory === "all") {

    menuContainer.innerHTML += `
        <div class="see-more-wrapper">
            <button id="seeMoreBtn" class="see-more-btn">
                ${showAllItems ? "Show Less ↑" : "See More ↓"}
            </button>
        </div>
    `;

    document.getElementById("seeMoreBtn").addEventListener("click", () => {
        showAllItems = !showAllItems;
        displayMenu(menuItems);
    });
}

}

displayMenu(menuItems);

const filterButtons = document.querySelectorAll(".filter-pill");

filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        filterButtons.forEach(btn => btn.classList.remove("active"));

        button.classList.add("active");

        const category = button.dataset.category;

        currentCategory = category;

if (category === "all") {

    showAllItems = false;
    displayMenu(menuItems);

} else {

    showAllItems = true;

    const filteredItems = menuItems.filter(item => item.category === category);
    displayMenu(filteredItems);

}

    });

});