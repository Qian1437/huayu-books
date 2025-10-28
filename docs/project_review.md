# Project Review (Sprint 9)



## Project Goals
- Build a prototype-level Chinese book e-commerce website  
- Support user registration / login / browsing / cart / checkout  
- Backend provides JSON-based data management  
- Keep frontend and backend separated for future scalability  



## Completed Features
- Basic frontend UI  
- Book display + category filtering  
- Shopping cart (quantity merge / persistence / remove)  
- User registration / login (localStorage persistence)  
- Backend product API (GET / POST)  
- Contact form API  
- UI improvements (unified image size, card spacing)  



##  Bug Fixes
- Image path error → Fixed  
- Cart item quantity not decreasing → Fixed  
- Login state not persistent → Fixed  
- Card height too tall → Fixed  



##  Challenges Faced
- Vite static asset loading mechanism (image path issue)  
- Coordinating localStorage with backend JSON files  
- Frontend styling (card alignment & height)  
- User experience (cart persistence, login state persistence)  



## Lessons Learned
- JSON files can serve as lightweight “databases” for prototyping  
- localStorage is crucial for frontend state persistence  
- Plan frontend & backend routes early to reduce refactoring costs later  
- Iterative development (sprint model) is highly suitable for solo developers  



## Areas for Improvement
- Use a real database (MongoDB / PostgreSQL)  
- Integrate payment APIs (Stripe / PayPal)  
- Improve mobile responsiveness  
- Use cloud storage / CDN for hosting images  
- Enhance admin dashboard (CRUD
