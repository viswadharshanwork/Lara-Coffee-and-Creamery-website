export interface MenuItem {
  name: string;
  price: number;
  veg: boolean;
  popular: boolean;
  description?: string;
}

export interface MenuCategory {
  category: string;
  items: MenuItem[];
}

export const menuData: MenuCategory[] = [
  {
    category: "All Day Breakfast",
    items: [
      { name: "Nutella Toast", price: 225, veg: true, popular: false },
      { name: "Eggs to Order", price: 165, veg: false, popular: false },
      { name: "Basil & Ham Benedict", price: 225, veg: false, popular: false },
      { name: "French Toast", price: 215, veg: true, popular: false },
      { name: "Bonafee Toast", price: 225, veg: true, popular: false }
    ]
  },
  {
    category: "Open Toasts",
    items: [
      { name: "Avocado & Nuts", price: 220, veg: true, popular: false },
      { name: "Hummus", price: 220, veg: true, popular: false },
      { name: "Red Pesto Paneer", price: 245, veg: true, popular: false },
      { name: "Cajun Chicken Toast", price: 245, veg: false, popular: false }
    ]
  },
  {
    category: "Starters",
    items: [
      { name: "Cheddar Tators", price: 195, veg: true, popular: false },
      { name: "Loaded Hash Browns", price: 195, veg: true, popular: false },
      { name: "Chicken Teriyaki Skewers", price: 215, veg: false, popular: false },
      { name: "Loaded Chicken Fries", price: 215, veg: false, popular: false },
      { name: "Bacon Wrapped Shrimps", price: 215, veg: false, popular: false },
      { name: "Chicken Millie Feuille", price: 215, veg: false, popular: false }
    ]
  },
  {
    category: "Handcrafted Sandwiches",
    items: [
      { name: "Jamaican Paneer", price: 225, veg: true, popular: true },
      { name: "Pesto Panini", price: 225, veg: true, popular: false },
      { name: "Nashville Chicken", price: 235, veg: false, popular: false },
      { name: "Pulled Chicken Sandwich", price: 245, veg: false, popular: true },
      { name: "Fish & Chips", price: 245, veg: false, popular: false },
      { name: "Peri Peri Grilled Chicken", price: 245, veg: false, popular: false }
    ]
  },
  {
    category: "Burgers",
    items: [
      { name: "Cheesy Burst Paneer", price: 230, veg: true, popular: false },
      { name: "Classic Veg", price: 250, veg: true, popular: false },
      { name: "Fried Chicken", price: 260, veg: false, popular: false },
      { name: "Spicy Prawns", price: 280, veg: false, popular: false },
      { name: "Lamb Squared", price: 300, veg: false, popular: false }
    ]
  },
  {
    category: "Pizzas",
    items: [
      { name: "Farmhouse Veg", price: 285, veg: true, popular: false },
      { name: "Pesto Primavera", price: 295, veg: true, popular: false },
      { name: "Tandoori Chicken", price: 295, veg: false, popular: false },
      { name: "Minced Lamb", price: 325, veg: false, popular: false }
    ]
  },
  {
    category: "Pasta",
    items: [
      { name: "Creamy Truffle Alfredo", price: 310, veg: true, popular: false },
      { name: "Aglio Olio", price: 320, veg: true, popular: false },
      { name: "Mac and Cheese", price: 330, veg: true, popular: false },
      { name: "Fusili Pesto", price: 340, veg: true, popular: false },
      { name: "San Marzano Arrabiata", price: 350, veg: true, popular: false },
      { name: "Agnello Bolognese", price: 380, veg: false, popular: false }
    ]
  },
  {
    category: "Hot & Cold Beverages",
    items: [
      { name: "Cappuccino", price: 200, veg: true, popular: true },
      { name: "Espresso", price: 120, veg: true, popular: false },
      { name: "Flat White", price: 160, veg: true, popular: false },
      { name: "Cafe Latte (Cold/Hot)", price: 200, veg: true, popular: false },
      { name: "Macchiato", price: 200, veg: true, popular: false },
      { name: "Cortado", price: 160, veg: true, popular: false },
      { name: "Mocha", price: 200, veg: true, popular: false },
      { name: "Steamed Milo", price: 210, veg: true, popular: false },
      { name: "Americano (Cold/Hot)", price: 160, veg: true, popular: false },
      { name: "Affogato (Caramel/Chocolate)", price: 160, veg: true, popular: false },
      { name: "Hot Chocolate", price: 250, veg: true, popular: true }
    ]
  },
  {
    category: "Shots",
    items: [
      { name: "Cafe Bombon", price: 140, veg: true, popular: false },
      { name: "Bullet Proof Coffee", price: 140, veg: true, popular: false },
      { name: "Grenade Shot", "price": 140, veg: true, popular: false }
    ]
  },
  {
    category: "Cold Brew",
    items: [
      { name: "Classic Cold Brew", price: 220, veg: true, popular: false },
      { name: "Karuppatti Cold Brew", price: 240, veg: true, popular: false },
      { name: "Litchi Cold Brew", price: 240, veg: true, popular: false },
      { name: "Mango and Espresso", price: 240, veg: true, popular: false },
      { name: "Berry and Espresso", price: 240, veg: true, popular: false },
      { name: "Mandarin and Espresso", price: 240, veg: true, popular: false },
      { name: "Ginger Ale and Espresso", price: 250, veg: true, popular: false }
    ]
  },
  {
    category: "Frappes",
    items: [
      { name: "Classic Cold Coffee", price: 220, veg: true, popular: false },
      { name: "Hazelnut Cold Coffee", price: 230, veg: true, popular: false },
      { name: "Vietnamese Cold Coffee", price: 240, veg: true, popular: false },
      { name: "Malted Cold Coffee", price: 240, veg: true, popular: false },
      { name: "Caramel Frappe", price: 240, veg: true, popular: false },
      { name: "Biscoff Frappe", price: 240, veg: true, popular: false },
      { name: "Mocha Frappe", price: 240, veg: true, popular: false }
    ]
  }
];
