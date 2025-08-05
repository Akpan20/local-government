# Firebase Studio - LGA Hub

This is a Next.js starter application for an LGA (Local Government Area) Hub, built within Firebase Studio.

## Getting Started

### Prerequisites

- Node.js (v18 or later recommended)
- npm or yarn
- MongoDB database server (v4.0 or later recommended for Prisma compatibility)

### Environment Setup

1.  **Create a `.env` file:**
    Copy the example environment file to a new file named `.env` in the project root:
    ```bash
    cp .env.example .env
    ```

2.  **Configure Environment Variables:**
    Open the newly created `.env` file and update the variables:
    *   `DATABASE_URL`: Set this to your MongoDB connection string. The default in `.env.example` points to a local MongoDB instance. Make sure your MongoDB server is running and the specified database will be created by Prisma if it doesn't exist.
        Example for local MongoDB: `mongodb://username:password@localhost:27017/databasename?authSource=admin`
        Example for MongoDB Atlas: `mongodb+srv://username:password@clustername.mongodb.net/databasename?retryWrites=true&w=majority`
    *   `JWT_SECRET`: Replace the placeholder with a strong, unique secret key. You can generate one using Node.js:
        ```bash
        node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
        ```
    *   `SERVER_PORT`: Port for the backend Express server (default is 3001).
    *   `CLIENT_URL`: URL for the Next.js frontend, used for CORS (default is `http://localhost:9002`).

### Database Setup

1.  **Install Prisma CLI (if not already global or use npx):**
    ```bash
    npm install prisma --save-dev 
    # or
    yarn add prisma --dev
    ```

2.  **Generate Prisma Client:**
    This step generates the Prisma Client based on your `prisma/schema.prisma` file. This should be run after any schema changes.
    ```bash
    npx prisma generate
    ```

3.  **Apply Schema to Database (MongoDB):**
    For MongoDB, `prisma migrate dev` behaves differently than with SQL databases. It doesn't create traditional migration files but rather syncs your schema with the database, creating collections and indexes if they don't exist.
    ```bash
    npx prisma migrate dev --name init 
    ```
    (Replace `init` with a descriptive name, though for MongoDB it's more for tracking schema versions).
    Alternatively, to just push schema changes without creating a migration history (often suitable for MongoDB development):
    ```bash
    npx prisma db push
    ```
    This command directly applies the schema to your MongoDB database.

4.  **(Optional) Seed the Database:**
    If you want to populate your database with initial data:
    ```bash
    npx prisma db seed
    ```
    Note: The seed script is configured in `prisma/seed.ts` and referenced in `package.json`. Ensure your `DATABASE_URL` in `.env` is correctly set before seeding.

### Running the Application

You need to run two separate processes: one for the Next.js frontend and one for the Express.js backend.

1.  **Start the Backend Server:**
    Open a terminal and run:
    ```bash
    npm run dev:server
    # or
    yarn dev:server
    ```
    This will start the Express.js server, typically on `http://localhost:3001` (or the port specified in `SERVER_PORT`). Look for the "Backend server is running..." message.

2.  **Start the Frontend Development Server:**
    Open another terminal and run:
    ```bash
    npm run dev
    # or
    yarn dev
    ```
    This will start the Next.js development server, typically on `http://localhost:9002`.

Now, you can access the application in your browser at `http://localhost:9002`.

### Other Useful Commands

-   **Build for Production:**
    ```bash
    npm run build
    yarn build
    ```
-   **Start Production Server (after build):**
    ```bash
    npm run start
    yarn start
    ```
-   **Lint Code:**
    ```bash
    npm run lint
    yarn lint
    ```
-   **Type Check:**
    ```bash
    npm run typecheck
    yarn typecheck
    ```
-   **Open Prisma Studio (database GUI, works with MongoDB):**
    ```bash
    npx prisma studio
    ```

## Project Structure

-   `src/app/`: Next.js App Router pages and layouts.
-   `src/components/`: Reusable React components (UI and layout).
-   `src/lib/`: Utility functions, API client, data definitions.
-   `src/contexts/`: React context providers (e.g., AuthContext).
-   `src/hooks/`: Custom React hooks.
-   `server/`: Express.js backend server code.
    -   `server/routes/`: API route handlers.
    -   `server/middleware/`: Custom Express middleware.
    -   `server/utils/`: Backend utility functions (JWT, password hashing).
-   `prisma/`: Prisma schema, (migration history for SQL, schema state for MongoDB), and seed script.
    -   `schema.prisma`: Defines your database models for MongoDB.
    -   `migrations/`: (Primarily for SQL, less relevant for Mongo in terms of SQL migration files).
    -   `seed.ts`: Script to populate initial data into MongoDB.
-   `public/`: Static assets.

To get started with development, take a look at `src/app/page.tsx`.
