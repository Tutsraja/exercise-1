# exercise-1
```markdown
# Responsive Shopping Cart Web Application

A responsive multi-page **Shopping Cart Web Application** built with **HTML5**, **CSS3** (Flexbox, CSS Grid, and media queries), and **vanilla JavaScript** using `localStorage`. It includes user **Registration**, **Login**, a **Product Catalog**, and a **Shopping Cart** with checkout functionality.

---

## Features

- **User Registration (`register.html`)**: Collects name, email, and password and stores user credentials in `localStorage`.
- **User Login (`index.html`)**: Authenticates users against the registered credentials stored in `localStorage` and redirects to the catalog upon success.
- **Product Catalog (`catalog.html`)**: Displays products (`Laptop`, `Mobile`, `Headphones`, `Smart Watch`) in a responsive **CSS Grid** layout with prices in Rupees (`₹`) and **Add to Cart** buttons.
- **Navigation Bar**: Responsive **Flexbox** navigation bar with links to Home, Cart, and a Logout button.
- **Shopping Cart (`cart.html`)**: Automatically displays added items from `localStorage`, calculates the total amount, allows removing individual items, and supports placing an order (checkout).
- **Responsive Design (`style.css`)**: Uses `auto-fit` / `minmax()` CSS Grid and `@media (max-width: 600px)` rules so the app adapts cleanly across desktop, tablet, and mobile screens.

---

## Tech Stack

- **HTML5** – Multi-page semantic structure and forms
- **CSS3** – Flexbox navigation, CSS Grid product catalog, shadows, and media queries (`style.css`)
- **JavaScript (ES6 & Web Storage API)** – `localStorage` state management, form handling, and DOM manipulation (`script.js`)

---

## Project Structure

```text
ShoppingCart/
├── index.html      # Login page
├── register.html   # User registration page
├── catalog.html    # Product catalog page
├── cart.html       # Shopping cart & checkout page
├── style.css       # Responsive styling (Flexbox, Grid, Media Queries)
├── script.js       # Registration, login, cart & checkout logic
└── README.md       # Project documentation

```

---

## Getting Started

1. **Clone the repository**
```bash
git clone [https://github.com/](https://github.com/)<your-username>/<your-repo-name>.git
cd ShoppingCart

```


2. **Open in browser**
* Open `register.html` in Google Chrome (or use **Live Server** in Visual Studio Code).
* Register a new account with your name, email, and password.
* Log in using `index.html`.
* Browse the **Product Catalog**, add items to your cart, and open **My Cart** to remove items or place an order.



---

## License

This project is open for educational and personal use.

```

```
