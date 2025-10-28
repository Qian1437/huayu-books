# Huayu Books

Huayu Books is an online bookstore prototype that provides culturally relevant Chinese educational materials for immigrant families and language learners in Switzerland.  
This project is built as a **full-stack web application** with a **React (Vite) frontend** and an **Express.js backend**, using **JSON files** as the data store (instead of a database).


##  Features

**Product Catalog** – Browse books with category filters  
**Add to Cart** – Shopping cart with localStorage persistence  
**Authentication** – Register & login system with local JSON storage  
**Product Management API** – Add new books to the catalog via backend API  
**Optional Contact Form API** – Users can submit inquiries (stored in backend JSON)  
**Responsive Layout (basic)** – Desktop-focused prototype, extendable to mobile  


# # Running the Project

1. Start Backend (Express Server)
```bash
cd server
node server.js
Server will run at: http://localhost:4000

```

2. Start Frontend (React + Vite)

```bash
cd client
npm run dev
Frontend will run at: http://localhost:5173

```


# #API Endpoints
Method	Endpoint	Description
POST	/api/register	Register a new user
POST	/api/login	User login
GET	/api/products	Fetch product list
POST	/api/products	Add new product
POST	/api/contact	(Optional) Contact form

* Detailed API reference: API.md

# #Testing & Usability
Manual Usability Tests – Verify core user flows:

Browse catalog

Add/remove items in cart

Checkout simulation

Register & login

Bug Tracking – Issues are documented in bugs.md

## Sprint Summary

Sprint 1: Product Listing 
Sprint 2: User Registration & Login
Sprint 3: simulated checkout 
Sprint 4:UI Refinement
Sprint 5: Cart persistence, login storage, UI refinements
Sprint 6: Backend integration with JSON, product API
Sprint 7: Optional features (About Us, Contact, Services sections)
Sprint 8: Final testing & refinement
Sprint 9: Documentation & review


## Future Improvements
Replace JSON with a real database (e.g., MongoDB, PostgreSQL)

Add image hosting via backend or CDN

Implement secure authentication (JWT sessions)

Expand responsive design for mobile devices

Admin dashboard for product & user management

## License
This project is for educational purposes only.
