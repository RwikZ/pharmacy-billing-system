Pharmacy Billing System

A full-stack web application for managing pharmacy operations including medicines, customers, and billing.

## Tech Stack

**Backend**
- Java 17
- Spring Boot 3.5
- Spring Data JPA / Hibernate
- MySQL 8.0
- Maven

**Frontend**
- React.js
- Axios
- React Router DOM

## Features

- 💊 **Medicine Management** — Add, view, update and delete medicines
- 👤 **Customer Management** — Manage customer records
- 🧾 **Billing** — Generate bills by selecting customer and medicines
- 📋 **Bill History** — View all previously generated bills

## Project Structure
pharmacy-billing-system/
├── pharmacy-backend/     # Spring Boot REST API
└── pharmacy-frontend/    # React Frontend

## 🚀 Getting Started

### Prerequisites
- Java 17+
- Node.js 18+
- MySQL 8.0+
- Maven

### Backend Setup
```bash
cd pharmacy-backend
mvn spring-boot:run
```

### Frontend Setup
```bash
cd pharmacy-frontend
npm install
npm start
```

### Database Setup
- Create a MySQL database named `pharmacy_db`
- Update credentials in `pharmacy-backend/src/main/resources/application.properties`

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/medicines | Get all medicines |
| POST | /api/medicines | Add medicine |
| PUT | /api/medicines/{id} | Update medicine |
| DELETE | /api/medicines/{id} | Delete medicine |
| GET | /api/customers | Get all customers |
| POST | /api/customers | Add customer |
| PUT | /api/customers/{id} | Update customer |
| DELETE | /api/customers/{id} | Delete customer |
| GET | /api/bills | Get all bills |
| POST | /api/bills | Create bill |
