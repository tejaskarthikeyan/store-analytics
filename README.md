#  Store Analytics - Full Stack Application

A complete full-stack application for managing products and calculating order analytics with real-time data visualization.

## Content

- **Backend**: Express.js API with MongoDB
- **Frontend**: React with real-time updates
- **Database**: MongoDB with 8 sample products and 10 sample orders
- **Features**: Add/edit products, view analytics, auto-calculated fields

## Quick Start (3 Commands)

### 1. Install Backend
```bash
cd backend
npm install
npm run dev
```

### 2. Install & Start Frontend (New Terminal)
```bash
cd frontend
npm install
npm start
```

### 3. Open Browser
```
http://localhost:3000
```

---

## folder Structure

```
.
├── backend/
│   ├── models/           (MongoDB schemas)
│   │   ├── Product.js
│   │   └── Order.js
│   ├── controllers/      (Business logic)
│   │   ├── productController.js
│   │   └── orderController.js
│   ├── routes/          (API endpoints)
│   │   ├── products.js
│   │   └── orders.js
│   ├── utils/           (Helpers)
│   │   └── calculations.js
│   ├── server.js        (Main app)
│   ├── package.json
│   └── .env
│
└── frontend/
    ├── src/
    │   ├── components/
    │   │   ├── ProductsTable.jsx   (Products CRUD)
    │   │   ├── OrderAnalytics.jsx  (Order calculations)
    │   │   └── Modal.jsx           (Reusable dialog)
    │   ├── services/
    │   │   └── api.js              (API calls)
    │   ├── styles/
    │   │   ├── App.css
    │   │   ├── ProductsTable.css
    │   │   ├── OrderAnalytics.css
    │   │   └── Modal.css
    │   ├── App.jsx
    │   └── index.js
    ├── package.json
    └── .env
```

---

## How It Works

### Data Flow

```
User Action (Web App)
        ↓
Frontend validates & sends to API
        ↓
Backend validates & updates MongoDB
        ↓
MongoDB stores data
        ↓
Frontend fetches updated data
        ↓
Screen refreshes instantly
```

### Example: Add a Product

1. Click "Add product" button
2. Fill form (ID, title, category, price, COGS)
3. Frontend validates
4. Sends POST to `/api/products`
5. Backend validates again (security)
6. Saves to MongoDB
7. Frontend updates table
8. Modal closes

---

## Database

### Connection
```
MongoDB: mongodb://localhost:27017/store-analytics
```

### Collections

**Products** 
(8 documents)
```javascript
{
  "_id": ObjectId,
  "productId": "P1001",
  "title": "Canvas Tote",
  "category": "Accessories",
  "unitPrice": 20,
  "cogs": 8,
  "createdAt": Date,
  "updatedAt": Date
}
```

**Orders** (10 documents)
```javascript
{
  "_id": ObjectId,
  "orderId": "O2001",
  "orderNumber": 1001,
  "sales": 62,
  "shipping": 5,
  "productLineItems": [
    {
      "productId": "P1002",
      "Quantity": 1,
      "discounts": 0,
      "taxes": 3
    }
  ],
  "createdAt": Date,
  "updatedAt": Date
}
```

---

## Calculations

### Formulas (All to 1 decimal place)

```javascript
Gross Sales = Σ(unitPrice × Quantity)
Total COGS = Σ(cogs × Quantity)
Sales = Gross Sales + Taxes - Discounts + Shipping
Gross Profit = Sales - Total COGS
Gross Margin % = (Gross Profit / Sales) × 100
```

### Example Order
```
Products: Graphic Tee (P1002) qty 1 @ $35, Coffee Mug (P1005) qty 2 @ $10

Gross Sales = (35 × 1) + (10 × 2) = $55.0
Total COGS = (14 × 1) + (3 × 2) = $20.0
Taxes = $4.0
Discounts = $2.0
Shipping = $5.0
Sales = 55 + 4 - 2 + 5 = $62.0
Gross Profit = 62 - 20 = $42.0
Gross Margin = (42 / 62) × 100 = 67.7%
```

---

## 🔌 API Endpoints

### Products
- `GET /api/products` - Get all products
- `GET /api/products/:id` - Get product by ID
- `POST /api/products` - Create product
- `PUT /api/products/:id` - Update product
- `DELETE /api/products/:id` - Delete product

### Orders
- `GET /api/orders` - Get all orders
- `GET /api/orders/analytics` - Get calculated analytics
- `GET /api/orders/:id` - Get order by ID
- `POST /api/orders` - Create order
- `POST /api/orders/initialize` - Seed sample data

---

## Features

- View 8 sample products
- Add new products with validation
- Edit products
- View 10 sample orders
- Auto-calculate analytics (Gross Sales, COGS, Profit, Margin)
- Recalculate all orders
- Real-time updates
- Responsive design
- Error handling
- Form validation (frontend + backend)

---

## Tech stack 

- **Frontend**: React 18, CSS3
- **Backend**: Express.js 4, Node.js
- **Database**: MongoDB 7
- **Other**: Mongoose (ODM), CORS

---

## configuration

### Backend (.env)
```
MONGODB_URI=mongodb://localhost:27017/store-analytics
PORT=5000
NODE_ENV=development
```

### Frontend (.env)
```
REACT_APP_API_URL=http://localhost:5000/api
```
---

# Make sure MongoDB is running
mongod

# Check connection string in backend/.env
MONGODB_URI=mongodb://localhost:27017/store-analytics
```
---

## Using MongoDB Tools

### VS Code Extension
1. Click MongoDB icon (left sidebar)
2. Click "+"
3. Enter: `mongodb://localhost:27017`
4. See all databases and collections

### MongoDB Compass
1. Open MongoDB Compass
2. Connect to: `mongodb://localhost:27017`
3. Browse store-analytics database
4. View/edit collections

---

## Sample Data

### Products
- P1001: Canvas Tote ($20) 
- P1002: Graphic Tee ($35)
- P1003: Sticker Pack ($15)
- P1004: Hoodie ($50)
- P1005: Coffee Mug ($10)
- P1006: Notebook ($25)
- P1007: Water Bottle ($40)
- P1008: Poster ($30)

### Orders
- 10 orders (Order #1001-1010)
- Each with multiple line items
- Pre-calculated taxes, discounts, shipping
- Ready for analytics calculations

---

## Workflow

### Adding a Product
1. Click "Add product"
2. Fill form
3. Click Save
4. Appears in table
5. Visible in MongoDB

### Editing a Product
1. Click ✎ icon
2. Edit form
3. Click Save
4. Table updates
5. Analytics recalculate automatically

### Viewing Analytics
1. See all orders
2. Shows calculations
3. Click Recalculate
4. Gets fresh calculations
5. Updates with latest prices

## Learning Resources

This application demonstrates:
- Full-stack JavaScript development
- REST API design
- MongoDB database design
- React component architecture
- Form validation patterns
- Error handling best practices
- CORS and API communication

---

##  Notes

- All prices rounded to 1 decimal place
- COGS = Cost of Goods Sold
- Gross Margin shown as percentage
- Product IDs must be unique
- Order numbers must be unique
- Data persists in MongoDB

---

# Backend
cd backend && npm run dev

# Frontend (new terminal)
cd frontend && npm start

# Open browser
http://localhost:3000
