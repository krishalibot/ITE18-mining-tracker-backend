# Mining Equipment & Inventory Tracker — Backend API

Backend REST API for the **Mining Equipment & Inventory Tracker** system (`ITE18-mining-tracker-backend`), built with **NestJS**, **TypeScript**, **PostgreSQL**, **TypeORM**, and **JWT Authentication**.

## Tech Stack

- **Framework:** NestJS (Node.js & TypeScript)
- **Database:** PostgreSQL (`mining_tracker`)
- **ORM & Migrations:** TypeORM
- **Authentication:** JWT Access & Refresh Tokens with `bcrypt` password hashing
- **Validation & Documentation:** `class-validator`, `class-transformer`, and Swagger OpenAPI (`/api/docs`)

## Prerequisites

- **Node.js** (v18+ recommended) and **npm**
- **PostgreSQL** with a database named `mining_tracker`

## Getting Started

1. **Install dependencies:**
   ```bash
   npm install