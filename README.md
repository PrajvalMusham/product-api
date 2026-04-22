# Product CRUD Web App (Express)

This project is an Express web application with a REST API to perform CRUD operations on products.
It includes:

- REST API endpoints for products
- Frontend UI that consumes the API
- Postman collection for API testing

## 1) Install and run

```bash
npm install
npm start
```

Open the app at:

http://localhost:3000

## 2) REST API endpoints

Base URL: http://localhost:3000

1. Get all products
- Method: GET
- URL: /api/products

2. Get one product
- Method: GET
- URL: /api/products/:id

3. Create product
- Method: POST
- URL: /api/products
- Body (JSON):

```json
{
  "name": "Mechanical Keyboard",
  "price": 99.99,
  "category": "Electronics",
  "stock": 15
}
```

4. Update product
- Method: PUT
- URL: /api/products/:id
- Body (JSON), partial update supported:

```json
{
  "price": 89.99,
  "stock": 20
}
```

5. Delete product
- Method: DELETE
- URL: /api/products/:id

## 3) Test with Postman

Import this file in Postman:

- postman/Products-CRUD.postman_collection.json

Variable included:

- baseUrl = http://localhost:3000

## 4) Deploy to GitHub (push project)

Run these commands from the project folder:

```bash
git init
git add .
git commit -m "Build Express products CRUD web app"
git branch -M main
git remote add origin https://github.com/<your-username>/<your-repo>.git
git push -u origin main
```

Then open your repository URL in browser.

## 5) Notes

- Data is stored in memory, so it resets when server restarts.
- Use Content-Type: application/json for POST and PUT requests.



