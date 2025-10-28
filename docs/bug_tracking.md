# Bug Tracking (Huayu Books Project)


# Bug Report Guidelines

- **Severity**: P0 (Critical) / P1 (Major) / P2 (Minor)
- **Environment**: Browser, Resolution, Device
- **Steps to Reproduce**: 1, 2, 3
- **Actual Result**:
- **Expected Result**:
- **Screenshot/Logs**:
- **Status**: Open → Fixed → Verified


# Bug List
## Sprint 1 – Project Setup
### Bug: React Router not rendering correctly
- **Severity**: P1  
- **Environment**: Chrome, 1920x1080  
- **Steps to Reproduce**:  
  1. Start dev server with `npm run dev`.  
  2. Navigate between Home and Login pages.  
- **Actual Result**: Blank page after navigation.  
- **Expected Result**: Page content should render properly.  
- **Screenshot / Logs**: N/A  
- **Status**: Fixed → Verified  


## Sprint 2 – Basic Pages
### Bug: Login/Register form alignment issue
- **Severity**: P2  
- **Environment**: Chrome, 1920x1080  
- **Steps to Reproduce**:  
  1. Open `/login` or `/register`.  
- **Actual Result**: Form displayed only in 1/3 of screen width, misaligned.  
- **Expected Result**: Form should be centered and visually balanced.  
- **Screenshot / Logs**: N/A  
- **Status**: Fixed → Verified  

---

## Sprint 3 – Styling
### Bug: Header too short and visually unbalanced
- **Severity**: P2  
- **Environment**: Firefox, 1366x768  
- **Steps to Reproduce**:  
  1. Open homepage.  
- **Actual Result**: Header bar height too small; text cramped.  
- **Expected Result**: Header should have consistent padding and balanced height.  
- **Screenshot / Logs**: Provided earlier.  
- **Status**: Fixed → Verified  

---

## Sprint 4 – Cart Prototype
### Bug: Cart data lost on refresh
- **Severity**: P1  
- **Environment**: Chrome, 1920x1080  
- **Steps to Reproduce**:  
  1. Add items to cart.  
  2. Refresh the page.  
- **Actual Result**: Cart becomes empty.  
- **Expected Result**: Cart data should persist across refresh.  
- **Status**: Open (planned for Sprint 5)  

### Bug: Removing item deletes all copies
- **Severity**: P1  
- **Environment**: Chrome, 1920x1080  
- **Steps to Reproduce**:  
  1. Add 3 copies of the same book.  
  2. Click "Remove".  
- **Actual Result**: All 3 copies removed at once.  
- **Expected Result**: Only 1 copy should be removed per click.  
- **Status**: Fixed in Sprint 5  

---

## Sprint 5 – Backend Enhancement
### Bug: Cart + Login not synchronized
- **Severity**: P1  
- **Environment**: Chrome, 1920x1080  
- **Steps to Reproduce**:  
  1. Log in.  
  2. Add items to cart.  
  3. Refresh.  
- **Actual Result**: Cart persists (via localStorage) but login state lost.  
- **Expected Result**: Both login and cart state should persist.  
- **Status**: Fixed → Verified  

### Bug: Product grid images overlapping
- **Severity**: P2  
- **Environment**: Chrome, 1366x768  
- **Steps to Reproduce**:  
  1. Open product list.  
- **Actual Result**: Books overlapped vertically; no spacing.  
- **Expected Result**: Proper spacing between rows.  
- **Status**: Fixed → Verified  

---

## Sprint 6 – Backend Integration
### Bug: Product images not displaying
- **Severity**: P0  
- **Environment**: Chrome, 1920x1080  
- **Steps to Reproduce**:  
  1. Run `npm run dev` and `node server.js`.  
  2. Open homepage.  
- **Actual Result**: Product list loads but images missing.  
- **Expected Result**: Images should be displayed correctly.  
- **Root Cause**: Wrong `cover` path in `products.json` after backend migration.  
- **Status**: Fixed → Verified  

---

## Sprint 7 – Optional Features
### Bug: Image sizes inconsistent
- **Severity**: P2  
- **Environment**: Chrome, 1920x1080  
- **Steps to Reproduce**:  
  1. Open homepage product list.  
- **Actual Result**: Different book images shown with different heights.  
- **Expected Result**: All images should have consistent size (e.g., 250px height, `object-fit: cover`).  
- **Status**: Fixed → Verified  

### Bug: Product cards too tall
- **Severity**: P2  
- **Environment**: Chrome, 1920x1080  
- **Steps to Reproduce**:  
  1. Open homepage product list.  
- **Actual Result**: Large gap between book info and “Add to Cart” button.  
- **Expected Result**: Card layout should be more compact.  
- **Status**: Fixed → Verified  

---

# Summary of Severity
- **P0**: 1 bug (image not displayed, Sprint 6)  
- **P1**: 4 bugs (cart persistence, remove item, cart/login sync, etc.)  
- **P2**: 5 bugs (alignment, styling, spacing, card layout, etc.)  
