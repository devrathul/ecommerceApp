# Full Stack Development V8 -- Module 5

## Module-End Assignment

**Project:** End-to-End MERN Stack E-Commerce Platform -- Frontend +
Backend Integration

------------------------------------------------------------------------

## 1. Assignment Overview

Build a fully integrated MERN Stack E-Commerce Application that combines
a React frontend with a Node.js, Express, and MongoDB backend.

The application should demonstrate seamless communication between the
user interface and server, reliable data flow, secure authentication,
and a cohesive user experience.

### Backend Requirements

-   Secure JWT authentication and password hashing using `bcryptjs`.
-   Structured CRUD APIs for Products, Orders, and User Profiles.
-   Product filtering, sorting, and searching through API endpoints.
-   RapidMiner-based recommendation system for tailored product
    suggestions.
-   Role-based access control (Admin/User) using middleware.
-   Scalable folder architecture with clean routing and modular
    controllers.

### Frontend Requirements

-   Product listing, product detail view, filtering, and search using
    React Router and Axios connected to backend APIs.
-   Global state management with React Redux for cart and login state.
-   Responsive UI using Bootstrap or Tailwind CSS.
-   Contact form with validation.
-   Login/logout flow synchronized with backend authentication.
-   Deployment to Netlify, Vercel, or Render, with GitHub version
    control.

### Full-Stack Integration Requirements

-   The frontend must consume backend API endpoints for authentication,
    products, and orders.
-   Use environment variables in Vite and Node.js for secure API URL
    management.
-   Handle errors, loading states, and token validation gracefully.

------------------------------------------------------------------------

## 2. Skills to Be Evaluated

  ---------------------------------------------------------------------------
  Assignment Section Core Skill           Sub-Skill         Expected
                                                            Proficiency
  ------------------ -------------------- ----------------- -----------------
  MERN Architecture  Full-Stack           End-to-end        Intermediate
                     Engineering          integration, API  
                                          consumption       

  Backend            Node.js + Express    CRUD,             Intermediate
  Development                             authentication,   
                                          middleware,       
                                          folder structure  

  Frontend           React                Components,       Intermediate
  Development                             hooks, routing    

  Authentication     JWT + bcryptjs       Login, token      Intermediate
  Flow                                    handling,         
                                          protected routes  

  Product            API Integration      Dynamic querying, Intermediate
  Filtering/Search                        state             
                                          synchronization   

  Recommendation     RapidMiner           Product           Beginner
  System                                  recommendations   

  State Management   React Redux          Cart and          Intermediate
                                          authentication    
                                          state             

  Styling &          Tailwind/Bootstrap   Layout, grid,     Intermediate
  Responsiveness                          media queries     

  Version Control    Git & GitHub         Repository setup, Beginner
                                          commit management 

  Deployment         Netlify / Vercel /   Live hosting,     Beginner
                     Render               environment setup 
  ---------------------------------------------------------------------------

------------------------------------------------------------------------

## 3. Rubric and Mark Allocation

**Total: 25 marks**

  -------------------------------------------------------------------------------------
  Skill /                Full Marks Criteria for Full Partial Credit     Partial Credit
  Component                         Marks             Description                 Range
  ---------------- ---------------- ----------------- ---------------- ----------------
  MERN Integration                4 Frontend and      Minor                        2--3
  Workflow                          backend           integration      
                                    communicate       issues           
                                    flawlessly                         

  Backend CRUD &                  5 Fully functional  Missing                  2.5--3.5
  Auth                              CRUD, JWT         validation or    
                                    authentication,   partial          
                                    and RBAC          endpoints        

  React Components                3 Modular           Limited reuse or         1.5--2.5
  & Hooks                           components and    missing hooks    
                                    proper state                       
                                    management                         

  API Integration                 3 Stable Axios      API works but              1.5--2
  (Frontend ↔                       calls, error      lacks robustness 
  Backend)                          handling, and                      
                                    correct data flow                  

  Redux Toolkit                   3 Global states     Only partial               1.5--2
  (Cart & Auth)                     implemented       global logic     
                                    cleanly                            

  Recommendation                  3 RapidMiner        Basic or                   1.5--2
  System                            integrated for    incomplete       
                                    product           integration      
                                    recommendations                    

  UI/UX &                         2 Clean, responsive Minor breakpoint           1--1.5
  Responsiveness                    layouts           issues           

  Login &                         1 Token handled     Partial                       0.5
  Protected Routes                  properly in UI    implementation   

  GitHub +                        1 Live site and     Repository                    0.5
  Deployment                        repository with   present but weak 
                                    commits           documentation    

  **Total**                  **25**                                    
  -------------------------------------------------------------------------------------

------------------------------------------------------------------------

## 4. Skill Taxonomy and Technology Stack

### Backend

-   **Node.js + Express:** Server processing and endpoint orchestration.
-   **MongoDB + Mongoose:** Schema modeling and persistent storage.
-   **bcryptjs / jsonwebtoken:** Secure authentication pipelines.
-   **RapidMiner:** Generating intelligent product recommendations.

### Frontend

-   **React (Vite):** Component architecture and event-driven UI.
-   **React Router DOM:** Dynamic, multi-page navigation.
-   **Axios:** Consuming backend APIs.
-   **Redux Toolkit:** Global cart and authentication flows.
-   **Bootstrap / Tailwind:** Responsive layout and UI consistency.

### Version Control

-   **Git + GitHub:** Repository management and deployment pipelines.

------------------------------------------------------------------------

## 5. Project Setup

### 5.1 Backend Setup

#### Step 1: Initialize the project

``` bash
mkdir ecommerce-backend
cd ecommerce-backend
npm init -y
```

#### Step 2: Install dependencies

Core dependencies:

``` bash
npm install express mongoose dotenv cors bcryptjs jsonwebtoken
```

  Package          Purpose
  ---------------- ----------------------------------------
  `express`        Web framework for building APIs
  `mongoose`       MongoDB connection and schema modeling
  `dotenv`         Environment variable management
  `cors`           Enables cross-origin requests
  `bcryptjs`       Password hashing
  `jsonwebtoken`   Token-based authentication

Development dependency:

``` bash
npm install --save-dev nodemon
```

-   `nodemon` automatically restarts the server when files change.

#### Step 3: Run the backend server

``` bash
npm run dev
```

Make sure the `dev` script is configured in the backend `package.json`.

### 5.2 Frontend Setup

#### Step 1: Create a React application using Vite

``` bash
npm create vite@latest ecommerce-frontend
```

Follow the prompts to select React and the preferred JavaScript or
TypeScript option.

#### Step 2: Install dependencies

``` bash
cd ecommerce-frontend
npm install
npm install react-router-dom axios react-icons react-redux @reduxjs/toolkit
```

  Package              Purpose
  -------------------- --------------------------------------
  `react-router-dom`   Navigation between pages/components
  `axios`              Making API requests
  `react-icons`        Icons for the React application
  `react-redux`        Connecting React components to Redux
  `@reduxjs/toolkit`   Managing global application state

#### Step 3: Run the frontend development server

``` bash
npm run dev
```

------------------------------------------------------------------------

## 6. Recommended Folder Structure

The following structures are recommended by the assignment.

### 6.1 Backend

``` text
ecommerce-backend/
│
├── index.js                         # Main entry point for Express
│
├── config/
│   └── dbConnection.js              # MongoDB connection setup
│
├── models/
│   ├── user.js                      # User schema and model
│   ├── product.js                   # Product schema and model
│   └── order.js                     # Order schema and model
│
├── controllers/
│   ├── authentication.js            # Registration, login, JWT generation
│   ├── userProfile.js               # User profile CRUD operations
│   ├── productController.js         # Product CRUD, filtering, and search
│   ├── orderController.js           # Order placement, updates, and tracking
│   └── analyticsController.js       # RapidMiner recommendation logic
│
├── routes/
│   ├── authenticationRoutes.js      # Authentication endpoints
│   ├── userProfileRoutes.js         # User profile endpoints
│   ├── productRoutes.js             # Product CRUD and search endpoints
│   ├── orderRoutes.js               # Order management endpoints
│   └── analyticsRoutes.js           # Recommendation endpoints
│
├── middleware/
│   ├── authMiddleware.js            # JWT verification and role-based access
│   └── errorHandler.js              # Centralized error handling
│
├── .env                             # Environment variables
├── .gitignore                       # Git ignore rules
├── package.json
└── README.md
```

### 6.2 Frontend

``` text
ecommerce-frontend/
│
├── src/
│   ├── assets/
│   │
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── Footer.jsx
│   │   ├── ProductCard.jsx
│   │   ├── CartItem.jsx
│   │   └── ProtectedRoute.jsx
│   │
│   ├── redux/
│   │   ├── store.js
│   │   ├── slices/
│   │   │   ├── authSlice.js
│   │   │   ├── productSlice.js
│   │   │   ├── cartSlice.js
│   │   │   └── orderSlice.js
│   │   └── thunks/
│   │       ├── authThunks.js
│   │       ├── productThunks.js
│   │       ├── cartThunks.js
│   │       └── orderThunks.js
│   │
│   ├── api/
│   │   └── axiosInstance.js
│   │
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── ProductDetail.jsx
│   │   ├── Cart.jsx
│   │   ├── Orders.jsx
│   │   ├── Contact.jsx
│   │   └── Login.jsx
│   │
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
│
└── package.json
```

------------------------------------------------------------------------

## 7. Evaluation Guidelines

The assignment will be evaluated using the following process:

1.  Review the student's live website and GitHub repository.
2.  Match the student's work in each assignment section to the
    corresponding skills in the skill taxonomy.
3.  Evaluate each skill independently using the rubric and assign full,
    partial, or no credit.
4.  Record ambiguous or borderline cases and provide constructive
    feedback for partial achievements.
5.  Provide overall comments describing strengths and improvement areas
    for each skill.
6.  Avoid subjective judgments based only on visual aesthetics; focus on
    technical requirements and functional correctness.

------------------------------------------------------------------------

## 8. Achievement Criteria and Passing Rules

-   The student must obtain **full marks** in the following core areas
    to pass:
    -   Semantic All CRUD API Creation
    -   Authentication and Authorization
    -   Proper API Integration
    -   Responsive Frontend Application
-   Partial achievement is allowed in up to **two minor skill
    categories**, but not in core skills.
-   A detailed scorecard with comments must accompany each evaluated
    assignment.

------------------------------------------------------------------------

## 9. Project Completion Checklist

Use this checklist to track the implementation against the assignment
requirements.

### Backend

-   [ ] Node.js and Express server is configured.
-   [ ] MongoDB connection is configured using Mongoose.
-   [ ] User registration and login use bcryptjs and JWT.
-   [ ] Role-based access control is implemented for Admin and User.
-   [ ] Product CRUD APIs are implemented.
-   [ ] Order CRUD/management APIs are implemented.
-   [ ] User profile CRUD APIs are implemented.
-   [ ] Product filtering, sorting, and search are available through API
    endpoints.
-   [ ] RapidMiner recommendation functionality is integrated.
-   [ ] Authentication and error-handling middleware are configured.

### Frontend

-   [ ] React application is created using Vite.
-   [ ] Product listing and product detail pages are implemented.
-   [ ] Product filtering and search use backend APIs.
-   [ ] React Router DOM handles navigation.
-   [ ] Axios is configured for backend API communication.
-   [ ] Redux Toolkit manages cart and authentication state.
-   [ ] Login/logout is synchronized with backend authentication.
-   [ ] Protected routes and token handling are implemented.
-   [ ] Contact form validation is implemented.
-   [ ] UI is responsive using Bootstrap or Tailwind CSS.

### Integration and Delivery

-   [ ] Frontend consumes backend authentication, product, and order
    APIs.
-   [ ] Vite and Node.js environment variables are configured.
-   [ ] Loading states and API errors are handled.
-   [ ] Token validation is handled gracefully.
-   [ ] Code is committed and pushed to GitHub.
-   [ ] Application is deployed to Netlify, Vercel, or Render.
-   [ ] Live application and GitHub repository links are available for
    evaluation.

------------------------------------------------------------------------

## 10. Important Notes

-   The folder structures above are recommendations from the assignment
    document.
-   The assignment specifies the required technologies and capabilities;
    implementation details such as exact API URLs, database fields, and
    deployment configuration should be defined during development.
-   The assignment does not provide exact RapidMiner setup instructions
    or API endpoint definitions. These need to be planned and
    implemented as part of the project.

------------------------------------------------------------------------

## 11. Implemented Server API

The Express API is in `server/`. Create a `server/.env` file and set
`MONGO_URI`, `JWT_SECRET`, and `CLIENT_ORIGIN`, then run:

```bash
cd server
npm install
npm run dev
```

Example local environment values:

```env
MONGO_URI=mongodb+srv://<username>:<password>@<cluster>/<database>
JWT_SECRET=<long-random-secret>
JWT_EXPIRES_IN=1d
CLIENT_ORIGIN=http://localhost:5173
```

The API listens on port `5000` by default. `CLIENT_ORIGIN` accepts a
comma-separated list of allowed browser origins. `GET /api/health`
returns the API status. Database-backed requests connect through Mongoose
using `MONGO_URI`.

| Method | Endpoint | Access | Purpose |
|---|---|---|---|
| POST | `/api/auth/register` | Public | Create a user account |
| POST | `/api/auth/login` | Public | Verify credentials and return a JWT |
| GET | `/api/auth/me` | User | Get the authenticated user |
| GET/PATCH/DELETE | `/api/users/me` | User | Read, update, or delete own profile |
| GET | `/api/products` | Public | List active products |
| GET | `/api/products/:id` | Public | Get an active product |
| POST | `/api/products` | Admin | Create a product |
| PATCH/DELETE | `/api/products/:id` | Admin | Update/archive a product |
| GET/POST | `/api/orders` | User | List own orders / place an order |
| GET/DELETE | `/api/orders/:id` | Owner or admin | View an order / cancel a pending order; admins may remove pending or cancelled orders |
| PATCH | `/api/orders/:id/status` | Admin | Update order status |
| GET | `/api/analytics/recommendations` | Public | Get category/popularity-based catalog recommendations |
| POST | `/api/contact` | Public | Validate and save a contact message |

Product listing supports `search`, `category`, `minPrice`, `maxPrice`,
`sort` (`newest`, `price_asc`, `price_desc`, `name_asc`, `popular`),
`page`, and `limit` query parameters. Send protected requests with
`Authorization: Bearer <token>`. Product and order request validation,
password hashing, role checks, ownership checks, inventory reservation,
and centralized JSON error responses are handled by the server.

An order request accepts `items: [{ "productId": "<id>", "quantity": 1 }]`
and a `shippingAddress` with `name`, `phone`, `street`, `city`,
`postalCode`, and `country` (optional `state`). Prices and totals are
looked up and calculated from the database.

New accounts always receive the `user` role. Promote a trusted account
to `admin` directly in MongoDB; never accept a role from the public
registration endpoint. Product and order prices are computed by the
server, not accepted from the client. Payment currently supports cash
on delivery only; no payment processor is connected.

The recommendation endpoint currently provides catalog-based suggestions
sorted by recorded sales and recency. The README does not define a
RapidMiner service URL, authentication method, or request/response
contract, so a live RapidMiner connector cannot be configured yet.

------------------------------------------------------------------------

## 12. Implemented Client

The React client is in `client/`. Create `client/.env` from the following
values and then start the Vite development server:

```env
API_BASE_URL=http://localhost:5000/api
CURRENCY=USD
API_PROXY_TARGET=http://localhost:5000
```

```bash
cd client
npm install
npm run dev
```

The client uses React Router, Axios, and Redux Toolkit. It provides
catalog search/filter/sort, product details and recommendations, a
locally persisted cart, cash-on-delivery checkout, login/registration,
protected profile and order pages, contact submissions, and an
administrator product/order management view.
Authentication tokens and the cart are stored in browser local storage;
use HTTPS in production and do not store payment credentials here.
During development, Vite proxies `/api` requests to
`http://localhost:5000`; set `API_PROXY_TARGET` if the server runs at a
different address. For a separately hosted API, set
`VITE_API_BASE_URL` to its `/api` URL and allow the deployed client origin
through the server’s `CLIENT_ORIGIN`.

For Vercel, the frontend and backend are deployed separately:

- Frontend: `https://ecommerce-app-gyx1.vercel.app`
- Backend: `https://ecommerce-app-phi-rosy.vercel.app`

The frontend `client/vercel.json` rewrites `/api/*` requests to the
backend domain. Set the backend `CLIENT_ORIGIN` to the exact frontend
origin:

```env
CLIENT_ORIGIN=https://ecommerce-app-gyx1.vercel.app
MONGO_URI=<MongoDB Atlas connection string>
JWT_SECRET=<long-random-secret>
JWT_EXPIRES_IN=1d
```

Set `MONGO_URI`, `JWT_SECRET`, and `CLIENT_ORIGIN` in the backend
Vercel project's Environment Variables. Set `VITE_API_BASE_URL` only if
the Axios configuration is updated to use a `VITE_` variable; otherwise
the `/api` rewrite is the supported deployment configuration. MongoDB
Atlas must allow Vercel connections, normally by adding `0.0.0.0/0` under
Network Access. Redeploy after changing environment variables.

## 13. Testing Credentials

Use the following credentials for administrator testing:

- Email: `admin@gmail.com`
- Password: `admin@1234`

The account must exist in MongoDB with `role: "admin"`. Register it or
update a trusted account directly in MongoDB:

```javascript
db.users.updateOne(
  { email: "admin@gmail.com" },
  { $set: { role: "admin" } }
)
```

For public demonstration/testing only, do not use these credentials as
real production administrator credentials. Change the password and
rotate JWT secrets after testing.
