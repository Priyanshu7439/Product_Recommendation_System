function svgImage(label) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="400" height="400"><rect width="100%" height="100%" fill="#e2e8f0"/><text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" font-family="Arial, sans-serif" font-size="28" fill="#0f172a">${label}</text></svg>`;
  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
}

const products = [
  { id: 1, name: "Samsung Galaxy A55", category: "Phones", price: 399, description: "Balanced phone with excellent camera and battery.", image: svgImage("Samsung Galaxy A55") },
  { id: 2, name: "Nothing Phone 3a", category: "Phones", price: 449, description: "Clean Android experience with smooth performance.", image: svgImage("Nothing Phone 3a") },
  { id: 3, name: "Moto G84", category: "Phones", price: 249, description: "Affordable phone with AMOLED display.", image: svgImage("Moto G84") },
  { id: 4, name: "Redmi Note 13", category: "Phones", price: 219, description: "Budget phone with excellent value.", image: svgImage("Redmi Note 13") },
  { id: 5, name: "OnePlus Nord CE4", category: "Phones", price: 329, description: "Fast charging and reliable performance.", image: svgImage("OnePlus Nord CE4") },
  { id: 6, name: "Google Pixel 8a", category: "Phones", price: 499, description: "Outstanding AI camera features.", image: svgImage("Google Pixel 8a") },
  { id: 7, name: "Realme GT 6T", category: "Phones", price: 379, description: "Powerful processor with smooth display.", image: svgImage("Realme GT 6T") },
  { id: 8, name: "POCO X6 Pro", category: "Phones", price: 299, description: "Gaming phone with flagship-level chipset.", image: svgImage("POCO X6 Pro") },
  { id: 9, name: "Vivo V30e", category: "Phones", price: 289, description: "Slim design with strong battery.", image: svgImage("Vivo V30e") },
  { id: 10, name: "iPhone 15", category: "Phones", price: 799, description: "Premium Apple smartphone.", image: svgImage("iPhone 15") },
  { id: 11, name: "Acer Aspire 5", category: "Laptops", price: 599, description: "Reliable everyday laptop.", image: svgImage("Acer Aspire 5") },
  { id: 12, name: "Lenovo IdeaPad Slim 5", category: "Laptops", price: 699, description: "Thin and lightweight productivity laptop.", image: svgImage("Lenovo IdeaPad Slim 5") },
  { id: 13, name: "HP Pavilion 15", category: "Laptops", price: 749, description: "Balanced laptop for work and study.", image: svgImage("HP Pavilion 15") },
  { id: 14, name: "ASUS Vivobook 15", category: "Laptops", price: 649, description: "Portable laptop with solid battery.", image: svgImage("ASUS Vivobook 15") },
  { id: 15, name: "Dell Inspiron 15", category: "Laptops", price: 799, description: "Great everyday performance.", image: svgImage("Dell Inspiron 15") },
  { id: 16, name: "MacBook Air M2", category: "Laptops", price: 1099, description: "Premium Apple laptop.", image: svgImage("MacBook Air M2") },
  { id: 17, name: "Dell XPS 13", category: "Laptops", price: 1199, description: "Premium ultrabook.", image: svgImage("Dell XPS 13") },
  { id: 18, name: "Lenovo Legion 5", category: "Laptops", price: 1299, description: "Gaming laptop.", image: svgImage("Lenovo Legion 5") },
  { id: 19, name: "ASUS ROG Zephyrus G14", category: "Laptops", price: 1499, description: "Powerful gaming laptop.", image: svgImage("ASUS ROG Zephyrus G14") },
  { id: 20, name: "Microsoft Surface Laptop 7", category: "Laptops", price: 999, description: "Premium productivity laptop.", image: svgImage("Microsoft Surface Laptop 7") },
  { id: 21, name: "JBL Tune 770NC", category: "Headphones", price: 129, description: "Wireless ANC headphones.", image: svgImage("JBL Tune 770NC") },
  { id: 22, name: "Sony WH-CH720N", category: "Headphones", price: 149, description: "Lightweight ANC headphones.", image: svgImage("Sony WH-CH720N") },
  { id: 23, name: "Beats Studio Pro", category: "Headphones", price: 249, description: "Premium bass-heavy sound.", image: svgImage("Beats Studio Pro") },
  { id: 24, name: "Sony WH-1000XM5", category: "Headphones", price: 349, description: "Industry-leading noise cancellation.", image: svgImage("Sony WH-1000XM5") },
  { id: 25, name: "Anker Soundcore Q30", category: "Headphones", price: 99, description: "Excellent value ANC headphones.", image: svgImage("Anker Soundcore Q30") },
  { id: 26, name: "Skullcandy Hesh ANC", category: "Headphones", price: 139, description: "Comfortable wireless headphones.", image: svgImage("Skullcandy Hesh ANC") },
  { id: 27, name: "Sennheiser Accentum", category: "Headphones", price: 179, description: "Balanced sound quality.", image: svgImage("Sennheiser Accentum") },
  { id: 28, name: "Bose QuietComfort", category: "Headphones", price: 329, description: "Premium comfort and ANC.", image: svgImage("Bose QuietComfort") },
  { id: 29, name: "Audio-Technica M50xBT2", category: "Headphones", price: 199, description: "Studio-grade wireless headphones.", image: svgImage("Audio-Technica M50xBT2") },
  { id: 30, name: "Marshall Major V", category: "Headphones", price: 169, description: "Classic design with rich sound.", image: svgImage("Marshall Major V") },
  { id: 31, name: "Samsung Galaxy Watch 6", category: "Smartwatches", price: 299, description: "Comprehensive health tracking.", image: svgImage("Samsung Galaxy Watch 6") },
  { id: 32, name: "Apple Watch Series 9", category: "Smartwatches", price: 399, description: "Advanced smartwatch ecosystem.", image: svgImage("Apple Watch Series 9") },
  { id: 33, name: "Garmin Venu 3", category: "Smartwatches", price: 449, description: "Excellent fitness tracking.", image: svgImage("Garmin Venu 3") },
  { id: 34, name: "Amazfit GTR 4", category: "Smartwatches", price: 199, description: "Long battery life.", image: svgImage("Amazfit GTR 4") },
  { id: 35, name: "Fitbit Versa 4", category: "Smartwatches", price: 229, description: "Fitness-focused smartwatch.", image: svgImage("Fitbit Versa 4") },
  { id: 36, name: "CMF Watch Pro", category: "Smartwatches", price: 99, description: "Affordable smartwatch.", image: svgImage("CMF Watch Pro") },
  { id: 37, name: "Redmi Watch 4", category: "Smartwatches", price: 119, description: "Budget smartwatch.", image: svgImage("Redmi Watch 4") },
  { id: 38, name: "Huawei Watch GT 4", category: "Smartwatches", price: 279, description: "Elegant smartwatch with long battery.", image: svgImage("Huawei Watch GT 4") },
  { id: 39, name: "OnePlus Watch 2", category: "Smartwatches", price: 249, description: "Smooth Wear OS experience.", image: svgImage("OnePlus Watch 2") },
  { id: 40, name: "Pixel Watch 2", category: "Smartwatches", price: 349, description: "Google ecosystem smartwatch.", image: svgImage("Pixel Watch 2") },
];

export default products;
