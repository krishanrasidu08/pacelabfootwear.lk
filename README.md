# StepUp Shoes — Front-End E-Commerce Store

A responsive front-end footwear e-commerce web application built with **HTML5**, **CSS3**, and **Vanilla JavaScript**, designed for an e-commerce coursework project and hosted on **GitHub Pages**.

## Live Demo
`https://yourusername.github.io/stepup-shoes/`

## Features
- **Product Catalog:** Browse running shoes, casual sneakers, and formal footwear with pricing in LKR.
- **Category & Search Filtering:** Filter products by category (*All, Sneakers, Running, Formal*) or search by shoe name and category in real time.
- **Size Selection & Size Guide:** Choose UK shoe sizes (`UK 6` to `UK 10`) on each product card, supported by a UK/US/EU/cm size conversion table.
- **Persistent Shopping Cart (`localStorage`):** Add shoes, adjust quantities (`+` / `-`), remove items, view live totals, and keep cart data across page reloads.
- **Checkout Flow:** Simulated order form collecting customer name, delivery address, phone number, and payment method with order confirmation.
- **Responsive Layout:** Adapts across desktop, tablet, and mobile screens.

## Project Structure

```text
stepup-shoes/
├── index.html   # Page structure, catalog container, size guide, cart drawer, and checkout modal
├── style.css    # Styling, responsive grid layout, cart drawer, and mobile breakpoints
├── script.js    # Product data, filtering/search logic, localStorage cart, and checkout handler
└── README.md    # Project documentation
