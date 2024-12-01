# Bakery Management System - Frontend

This project is the frontend implementation of the Bakery Management System. It is built using **React** with **Material-UI** for responsive and consistent UI design. The system allows admins and users to manage orders, pickups, and accessibility statements.

---

## Table of Contents

1. [Features](#features)
2. [Setup Instructions](#setup-instructions)
3. [Environment Variables](#environment-variables)
4. [File Structure](#file-structure)
5. [Key Pages and Components](#key-pages-and-components)
6. [Development Workflow](#development-workflow)
7. [Contributing Guidelines](#contributing-guidelines)
8. [Acknowledgements](#acknowledgements)

---

## Features

- **Admin Login**: Secure login for admins.
- **Order Management**: Create, view, and manage orders.
- **Product Pickup**: Displays products available for pickup.
- **Accessibility Statement**: Dedicated page for compliance information.
- **Responsive Design**: Fully optimized for desktop, tablet, and mobile views.
- **GraphQL Integration**: Efficient data fetching using GraphQL.
- **JWT Authentication**: Login with secure JWT-based token management for access control.
- **Performance Optimization**: Lighthouse-tested, optimized for best practices, accessibility, and SEO.

---

## Setup Instructions

### Prerequisites
- Node.js (>=16.x)
- npm (>=8.x)
- PostgreSQL backend server (connected via GraphQL)

### Installation

1. **Clone the repository**:
```bash
git clone https://gitlab.com/your-repo-name.git
cd your-repo-name
npm install
 ```

2. **Set up environment variables::**:
```bash
REACT_APP_API_URL=http://localhost:4000
REACT_APP_GRAPHQL_ENDPOINT=/graphql
```

3. **Start the application:**:  
```bash
npm run start
```

## Environment Variables

| Variable                     | Description                  | Example                 |
|------------------------------|------------------------------|-------------------------|
| `REACT_APP_API_URL`          | URL of the backend server    | `http://localhost:4000` |
| `REACT_APP_GRAPHQL_ENDPOINT` | Endpoint for GraphQL queries | `/graphql`              |

## File Structure
    
```plaintext
src/
├── components/
│   ├── Header.js          # Header with navigation
│   ├── Footer.js          # Footer with links
│   ├── WeekPicker.js      # Weekpicker component
│   ├── ProductCard.js      # Product card component
│   ├── CashierCard.js      # Cashier card component
├── services/
│   ├── DataBaseConnection.js    # GraphQL client setup
├── pages/
│   ├── AccessibilityStatementPage.js  # Accessibility statement page
│   ├── AdminDashboardPage.js          # Admin-specific dashboard
│   ├── LoginPage.js                   # Login page for admins
│   ├── LandingPage.js                 # Entry point for users
│   ├── OrderStartPage.js              # Start a new order
│   ├── OrderSelectPage.js             # Select products for order
│   ├── PickUpPage.js                  # Display products for pickup
│   ├── OrderCashierPage               # Display products for pickup
├── App.js                # Main application component
├── App.css               # Global styles
├── index.js              # Entry point for React
├── theme.js              # Material-UI theme customization
```

## Key Pages and Components

### Pages

1. __AdminLogin__
   - __Path__: ```/```
   - Allows admins to log in.
2. __LandingPage__
   - __Path__: ```/landing```
   - Entry page with options to navigate to orders, pickup, or overview.
3. __PickUpPage__
   - __Path__: ```/afhalen```
   - __GraphQL Query:__
```graphql 
query { 
   getProductsByDayOfWeek(day_of_week: "monday") {
     id
     price
     completed
     products {
       product_name
       price
     }
   }
}
```
4. __AccessibilityStatement__
   - __Path__: ```/toegankelijkheidsverklaring```
   - Displays compliance details with a button to navigate back.
5. __AdminDashboard__
   - __Path__: ```/admin-dashboard```
   - Provides options to manage products and view orders.
6. __OrderStartPage__
    - __Path__: ```/order-start```
    - Allows users to start a new order.
7. __OrderSelectPage__
    - __Path__: ```/order-select```
    - Displays available products for selection.
8. __OrderCashierPage__
    - __Path__: ```/order-cashier```
    - Displays available products for selection.
    - __GraphQL Query

### Components

1. __Header__
   - __Location__: ```components/Header.js```
   - Navigation bar with links to different pages.
2. __Footer__
    - __Location__: ```components/Footer.js```
    - Footer with links to social media and contact information.
3. __WeekPicker__
    - __Location__: ```components/WeekPicker.js```
    - Component to select a week for product pickup.
4. __ProductCard__
    - __Location__: ```components/ProductCard.js```
    - Card component to display product details.
5. __CashierCard__
    - __Location__: ```components/CashierCard.js```
    - Card component to display product details.


### Services

1. __DataBaseConnection__
   - __Location__: ```services/DataBaseConnection.js```
   - GraphQL client setup with Apollo Client.

## Development Workflow
1. Linting and Formatting:
```bash
npm run lint
npm run format
```
2. Testing:
```bash
npm test
```
3. Commits:
```plaintext
feat: add functionality to manage orders
fix: resolve login redirection issue 
```
4. Running the Application:
```bash
npm run start
npm run build
 ```
   
## Contributing Guidelines

### Feature Branch Workflow:

```bash
git checkout -b feature/your-feature-name
git push origin feature/your-feature-name
```

### Pull Requests:

Submit a merge request and include:
- Description of the feature or fix.
- Screenshots or logs for reference.

### Review Process:

Ensure all tests pass before requesting a merge.
Address feedback promptly.

## Acknowledgements

Special thanks to the team for their contributions:

- **UI Design**: Material-UI framework.
- **Backend Integration**: GraphQL and PostgreSQL setup.
- **Team Collaboration**: GitLab CI/CD and Agile workflows.
- For detailed documentation about the backend, refer to the README.md in the [backend repository](https://gitlab.com/ikdoeict/vakken/opo_agile_team_project/projecten/2425/2425_atp_bakkerij2/backend).