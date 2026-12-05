# Product Management System

A full-stack inventory management application developed using **Java, Spring Boot, Spring Data JPA, Hibernate, H2 Database, HTML, Bootstrap 5, and JavaScript**. The application provides RESTful APIs for managing products, tracking inventory, monitoring low-stock items, and generating product reports.

## Technologies Used

- **Backend:** Java, Spring Boot
- **ORM:** Spring Data JPA, Hibernate
- **Database:** H2 Database
- **Frontend:** HTML5, CSS3, Bootstrap 5, JavaScript
- **API:** RESTful Web Services
- **Build Tool:** Maven

## Features

- Add new products with product name, category, price, and quantity.
- View all available products in an inventory table.
- Update existing product information.
- Delete products with confirmation.
- Automatically generate unique Product IDs.
- Validate product prices (greater than 0.00).
- Validate product quantities (greater than or equal to 0).
- Display low-stock warning badges when product quantity is below 5.
- Filter products based on minimum price.
- Search products by category (case-insensitive).
- Generate top-stock reports with a configurable limit.
- Display inventory summary, including total products, low-stock items, and total stock units.

## Project Structure

```text
ProductManagementSystem/
│
├── src/
│   └── main/
│       ├── java/
│       │   └── .../
│       │       ├── controller/
│       │       ├── service/
│       │       ├── repository/
│       │       └── entity/
│       │
│       └── resources/
│           ├── static/
│           └── application.properties
│
├── output/
│   ├── interface.png
│   ├── add.png
│   ├── edit.png
│   ├── delete.png
│   ├── productreports.png
│   └── h2 console.png
│
├── pom.xml
└── README.md
```

## How to Run the Project

### Prerequisites

- JDK 17 or above
- Apache Maven 3.6.3 or above
- Visual Studio Code
- Java Extension Pack for VS Code

### Step 1: Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

### Step 2: Open the Project

Open the extracted project folder in Visual Studio Code.

### Step 3: Run the Application

Open the VS Code terminal and execute:

```bash
mvn spring-boot:run
```

### Step 4: Access the Application

Open your browser:

**Application:** http://localhost:8080

**H2 Database Console:** http://localhost:8080/h2-console

### H2 Database Configuration

| Field | Value |
|---|---|
| JDBC URL | `jdbc:h2:file:./data/productdb` |
| Driver Class | `org.h2.Driver` |
| Username | `sa` |
| Password | Leave empty |

The application uses a file-based H2 database to maintain product records across application restarts.

## REST API Endpoints

**Base URL:** `/api/v1/products`

| HTTP Method | Endpoint | Description |
|---|---|---|
| GET | `/api/v1/products` | Retrieve all products |
| GET | `/api/v1/products/{id}` | Retrieve product by ID |
| POST | `/api/v1/products` | Add a new product |
| PUT | `/api/v1/products/{id}` | Update an existing product |
| DELETE | `/api/v1/products/{id}` | Delete a product |
| GET | `/api/v1/products/reports/price?minPrice=100` | Filter products by minimum price |
| GET | `/api/v1/products/reports/category?category=Electronics` | Filter products by category |
| GET | `/api/v1/products/reports/top-stock?limit=5` | Display top-stock products |

## Sample JSON Request

```json
{
  "productName": "Wireless Mouse",
  "category": "Electronics",
  "price": 799.00,
  "quantity": 12
}
```


## Application Screenshots

### 1. Main Dashboard – Product Management System
![Main Dashboard](ProductManagementSystem/output/interface.png)

### 2. Add Product
![Add Product](ProductManagementSystem/output/add.png)

### 3. Edit Product
![Edit Product](ProductManagementSystem/output/edit.png)

### 4. Delete Product
![Delete Product](ProductManagementSystem/output/delete.png)

### 5. Product Reports
![Product Reports](ProductManagementSystem/output/productreports.png)

### 6. H2 Database Console
![H2 Database Console](ProductManagementSystem/output/h2%20console.png)

---

## Localhost API Outputs

### 7. Category Report
![Category Report](ProductManagementSystem/output/category.png)

### 8. Products API
![Products API](ProductManagementSystem/output/products.png)

### 9. Reports API
![Reports API](ProductManagementSystem/output/reports.png)

### 10. Top Stock Report
![Top Stock Report](ProductManagementSystem/output/topstock.png)

---

## Application Screenshots link

### 1. Main Dashboard – Product Management System
https://github.com/Tailor-Akash006/ProductManagementSystem/blob/main/ProductManagementSystem/output/interface.png

### 2. Add New Product – Product Registration
https://github.com/Tailor-Akash006/ProductManagementSystem/blob/main/ProductManagementSystem/output/add.png

### 3. Edit Product – Update Product Details
https://github.com/Tailor-Akash006/ProductManagementSystem/blob/main/ProductManagementSystem/output/edit.png

### 4. Delete Product – Product Removal
https://github.com/Tailor-Akash006/ProductManagementSystem/blob/main/ProductManagementSystem/output/delete.png

### 5. Product Reports – Price, Category & Top Stock Filtering
https://github.com/Tailor-Akash006/ProductManagementSystem/blob/main/ProductManagementSystem/output/productreports.png

### 6. H2 Database Console – Backend Database Management
https://github.com/Tailor-Akash006/ProductManagementSystem/blob/main/ProductManagementSystem/output/h2%20console.png


### 6. H2 Database Console – Backend Database Management
https://github.com/Tailor-Akash006/ProductManagementSystem/blob/main/ProductManagementSystem/output/h2%20console.png



