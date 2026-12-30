# Arise – Full-Stack E-Commerce Website

Arise is a full-stack e-commerce project built using **React**, **Spring Boot**, and **MySQL**.

This repository contains the frontend and backend applications, along with the demo product catalogue and product image assets.

This guide explains how to clone the repository, configure MySQL, set up environment variables, and run both applications locally.

---

## 1. Project Architecture(Rough)

```text
Arise/
│
├── backend/
│   ├── src/
│   │   └── main/
│   │       ├── java/com/arise/
│   │       │   ├── config/
│   │       │   ├── controller/
│   │       │   ├── dto/
│   │       │   ├── entity/
│   │       │   ├── mapper/
│   │       │   ├── repository/
│   │       │   └── service/
│   │       │
│   │       └── resources/
│   │           ├── demo/
│   │           │   └── products.json
│   │           ├── static/
│   │           │   └── images/
│   │           └── application.yml
│   │
│   ├── .env
│   └── pom.xml
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── services/
│   │   └── styles/
│   ├── .env
│   └── package.json
│
├── database/
│   └── schema.sql
│
├── .gitignore
└── README.md
```

The `database/schema.sql` file should contain the project's actual MySQL table definitions. See the database setup section below.

## 2. Technologies and Prerequisites

Install the following before starting:

| Technology | Version |
|---|---|
| Java JDK | 21 or later |
| Spring Boot | 4.2.1 |
| Maven | 3.9 or later |
| Node.js | LTS |
| npm | Included with Node.js |
| MySQL | 8.0 or later |
| Git | Latest version |
| IntelliJ IDEA | Recommended for backend |
| VS Code | Recommended for frontend |

Verify your installations:

```bash
java -version
mvn -version
node -v
npm -v
mysql --version
git --version
```

## 3. Clone the Repository

Open a terminal and clone the GitHub repository:

```bash
git clone https://github.com/TechWhizArt/Arise.git
```

Navigate into the project:

```bash
cd Arise
```

Open the project in IntelliJ IDEA or your preferred IDE.

## 4. MySQL Database Setup

Arise uses MySQL as its relational database.

The database name is:

```text
arise_db
```

### Step 1: Start MySQL

Make sure your MySQL server is running.

Log in:

```bash
mysql -u root -p
```

### Step 2: Create the database

```sql
CREATE DATABASE arise_db;
```

Verify:

```sql
SHOW DATABASES;
```

### Step 3: Import the database schema

The database schema defines the tables and relationships required by the backend.

The schema file should be located at:

```text
Arise/database/arise-schema.sql
```

Import it from the project root:

```bash
mysql -u root -p arise_db < database/schema.sql
```

Verify the tables:

```sql
USE arise_db;

SHOW TABLES;
```

The database schema includes tables for:

- Users and roles
- Addresses
- Categories
- Products
- Product images
- Product variants
- Inventory
- Carts and cart items
- Wishlists and wishlist items
- Coupons
- Orders and order items
- Payments
- Shipments and shipment tracking
- Reviews

**Important:** The `database/schema.sql` file must be committed to GitHub for this import command to work. Add the actual schema SQL to the repository before sharing it with your team.

## 5. Backend Configuration

Navigate to the backend directory:

```bash
cd backend
```

### Step 1: Configure environment variables

Create a file named `.env` inside the `backend/` directory.

```env
DB_URL=jdbc:mysql://localhost:3306/arise_db
DB_USERNAME=root
DB_PASSWORD=your_mysql_password
DB_DRIVER=com.mysql.cj.jdbc.Driver
```

Replace `your_mysql_password` with your own local MySQL password.

These variables configure the backend's database connection.

### Step 2: Verify application.yml

The backend uses Spring Boot configuration to load the environment variables.

The relevant configuration in `src/main/resources/application.yml` is:

```yaml
spring:
  config:
    import: optional:file:./.env[.properties]

  application:
    name: backend

  profiles:
    active: local

  datasource:
    url: ${DB_URL:jdbc:mysql://localhost:3306/arise_db}
    username: ${DB_USERNAME:root}
    password: ${DB_PASSWORD:}
    driver-class-name: ${DB_DRIVER:com.mysql.cj.jdbc.Driver}

  jpa:
    hibernate:
      ddl-auto: update
    show-sql: true

app:
  frontend-url: http://localhost:5173
```

The `local` profile activates the local demo data loader.

**Working directory matters:** The `.env` import uses a relative path. When running the backend through IntelliJ, set the working directory to the `backend` directory so Spring Boot can locate `backend/.env`.

### Step 3: Demo catalogue

The demo catalogue is stored at:

```text
backend/src/main/resources/demo/products.json
```

The `DemoDataLoader` class reads this JSON file when the application starts with the `local` profile.

It processes:

- Categories
- Products
- Product variants
- Inventory
- Product images

Product variants represent individual size and colour combinations. Inventory is maintained for each variant.

### Step 4: Product images

Product image files are stored inside:

```text
backend/src/main/resources/static/images/
```

Example assets:

```text
images/
├── menblack.jpg
├── menwhite.avif
├── womanblack.jpeg
└── womanwhite.avif
```

The JSON catalogue contains image paths such as:

```json
"imageUrl": "/images/menblack.jpg"
```

Spring Boot serves these files as static resources.

For example:

```text
http://localhost:8080/images/menblack.jpg
```

The demo loader also processes image records for existing products, so restarting the application can populate missing product images without recreating existing products and variants.

### Step 5: Database schema behaviour

The backend currently uses:

```yaml
spring:
  jpa:
    hibernate:
      ddl-auto: update
```

Hibernate can update the database structure based on the mapped entities. However, this is not a replacement for the complete project schema.

Import the provided SQL schema before starting the backend.

## 6. Running the Spring Boot Backend

There are two ways to run the backend.

### Option A: Using IntelliJ IDEA

1. Open the `backend` directory as a Maven project.
2. Wait for Maven dependencies to download.
3. Locate the main Spring Boot application class under `com.arise`.
4. Open the class containing the `main()` method.
5. Click the green Run button.

Check the run configuration:

- Working directory: `Arise/backend`
- Active profile: `local`

### Option B: Using the terminal

Navigate to the backend:

```bash
cd backend
```

Compile the project:

```bash
mvn clean compile
```

Run Spring Boot:

```bash
mvn spring-boot:run
```

The backend should start at:

```text
http://localhost:8080
```

Check the console for successful application startup and demo data loading messages.

## 7. Frontend Configuration

Open another terminal.

Navigate to the frontend:

```bash
cd frontend
```

### Step 1: Install dependencies

```bash
npm install
```

### Step 2: Configure frontend environment variables

Create a `.env` file inside the `frontend/` directory:

```env
VITE_API_BASE_URL=http://localhost:8080
```

This tells React where the Spring Boot backend is running.

The frontend API service uses this variable to construct API requests.

For example:

```javascript
const API_BASE_URL =
    import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080'
```

### Step 3: Start the frontend

```bash
npm run dev
```

Vite should start at:

```text
http://localhost:5173
```

Open this URL in your browser to access Arise.

## 8. API Endpoints

Once the backend is running, the following endpoints can be tested:

| Endpoint | Description |
|---|---|
| `GET /api/products` | Retrieve all products |
| `GET /api/products/featured` | Retrieve featured products |
| `GET /api/products/category/{categorySlug}` | Retrieve products by category |
| `GET /api/products/slug/{slug}` | Retrieve product details by slug |
| `GET /api/products/{id}` | Retrieve product details by ID |
| `GET /api/categories` | Retrieve categories |

### Localhost URLs

| Service | URL |
|---|---|
| React frontend | http://localhost:5173 |
| Spring Boot backend | http://localhost:8080 |
| Products API | http://localhost:8080/api/products |
| Categories API | http://localhost:8080/api/categories |
| Sample product image | http://localhost:8080/images/menblack.jpg |

You can open the Products API directly in your browser to inspect the returned product data and image URLs.

## 9. Environment Variables and API Keys

The confirmed local development configuration uses the following variables:

### Backend – `backend/.env`

```env
DB_URL=jdbc:mysql://localhost:3306/arise_db
DB_USERNAME=root
DB_PASSWORD=your_mysql_password
DB_DRIVER=com.mysql.cj.jdbc.Driver
```

| Variable | Purpose |
|---|---|
| `DB_URL` | MySQL JDBC connection URL |
| `DB_USERNAME` | MySQL username |
| `DB_PASSWORD` | MySQL password |
| `DB_DRIVER` | MySQL JDBC driver |

### Frontend – `frontend/.env`

```env
VITE_API_BASE_URL=http://localhost:8080
```

| Variable | Purpose |
|---|---|
| `VITE_API_BASE_URL` | Spring Boot backend URL |

At the current local development stage, these are the confirmed environment variables.

When external integrations such as payment gateways, email services or courier APIs are configured, their secret keys should be stored in `backend/.env` and accessed through Spring Boot configuration.

**Security note:** Never place private API keys or database passwords in frontend variables beginning with `VITE_`. These values are exposed to browser-side code.

Never commit `.env` files to GitHub.

## 10. Running Both Applications Together

Keep two terminals open.

### Terminal 1 – Backend

```bash
cd backend
mvn spring-boot:run
```

### Terminal 2 – Frontend

```bash
cd frontend
npm install
npm run dev
```

Open:

```text
http://localhost:5173
```

Both applications must be running for the frontend to retrieve product and category data from MySQL through the backend.

## 11. Troubleshooting

### MySQL connection failed

Check:

- MySQL server is running.
- `arise_db` exists.
- The SQL schema has been imported.
- Credentials in `backend/.env` are correct.
- The backend working directory is set to `backend/`.

### Products API returns an empty list

Check:

- The `local` Spring profile is active.
- `products.json` exists in `backend/src/main/resources/demo/`.
- The demo data loader is running.
- The database contains the expected product records.

### Product images are not loading

Check that image files exist inside:

```text
backend/src/main/resources/static/images/
```

Check that image paths in `products.json` start with `/images/`.

Test an image directly:

```text
http://localhost:8080/images/menblack.jpg
```

Check the database:

```sql
SELECT
    p.name,
    pi.image_url,
    pi.is_primary
FROM products p
LEFT JOIN product_images pi
    ON pi.product_id = p.id;
```

Also verify that the Products API response contains a non-null `imageUrl`.

### Frontend cannot connect to backend

Check the frontend `.env` file:

```env
VITE_API_BASE_URL=http://localhost:8080
```

Restart Vite after changing environment variables.

### Port already in use

Make sure ports `5173` and `8080` are available. Stop any previous development server using the same port before restarting.

## 12. Git and Team Development

Make sure the following entries are included in `.gitignore`:

```gitignore
.env
**/.env

node_modules/
dist/
target/

.idea/
*.iml
.DS_Store
```

The repository should include:

- Frontend source code
- Backend source code
- Maven `pom.xml`
- Frontend `package.json` and lockfile
- Database schema SQL file
- Demo catalogue JSON
- Product image assets
- README documentation

The repository should not include:

- Database passwords
- Private API keys
- `.env` files
- `node_modules`
- Maven `target` output
- Personal IDE configuration

---

## Quick Start

After completing the initial database and environment setup:

**Backend:**

```bash
cd backend
mvn spring-boot:run
```

**Frontend:**

```bash
cd frontend
npm install
npm run dev
```

Open:

http://localhost:5173

---

**Arise – Built with React, Spring Boot and MySQL.**