# 🛍️ Bundle Builder

A responsive **Bundle Builder** web application built using **HTML**, **CSS**, and **JavaScript**.  
This app allows users to **add products to a bundle**, track their selection progress, and get **30% off** when they add at least **3 items**.

---

## 📌 Features

- **Product Selection**: Add or remove products from the bundle.
- **Quantity Control**: Increase or decrease product quantities directly from the sidebar.
- **Progress Tracking**: Visual progress bar showing how many items are selected out of the required 3.
- **Automatic Discount**: 30% discount applied automatically when 3 or more products are added.
- **Responsive Design**: Fully mobile-friendly layout.
- **Toast Notification**: A popup message when items are successfully added to the cart.
- **Dynamic Price Calculation**: Subtotal and discount values update in real-time.

---

## 📂 Project Structure

├── index.html # Main HTML file
├── style.css # Styles for layout and responsiveness
├── script.js # JavaScript functionality
└── assets/ # Product images

---


### 💻 Desktop View
- Displays product grid and bundle sidebar side-by-side.
- Progress bar and selected items list are always visible.

### 📱 Mobile View
- Sidebar moves below the products.
- Selected items are displayed in a grid.

---

## 🚀 How It Works

1. **Add Products**  
   Click **"Add to Bundle"** on any product to add it to your bundle.  
   The button changes to **"Added to Bundle ✓"**.

2. **Track Progress**  
   The sidebar shows:
   - Number of items added
   - Progress bar
   - List of selected products with quantity controls

3. **Discount Activation**  
   Once **3 or more items** are added:
   - A **30% discount** is applied automatically
   - The "Add to Cart" button becomes active

4. **Checkout Simulation**  
   Clicking **"Add to Cart"**:
   - Shows a toast notification: **"Added to Cart ✓"**
   - Logs the selected bundle to the console (simulation)

---

## ⚙️ Technologies Used

- **HTML5** – Semantic markup for products, sidebar, and UI.
- **CSS3** – Styling, responsive design, and layout.
- **JavaScript** – DOM manipulation, state management, and event handling.

---

## 📱 Responsive Design

- **Desktop**: 3-column product layout + fixed sidebar.
- **Mobile**: 2-column product layout + smaller sidebar.


---

## 🔧 How to Run Locally

1. **Clone the repository**
   ```bash
   git clone https://github.com/your-username/bundle-builder.git
