# sv

Everything you need to build a Svelte project, powered by [`sv`](https://github.com/sveltejs/cli).

## Creating a project

If you're seeing this, you've probably already done this step. Congrats!

```sh
# create a new project
npx sv create my-app
```

To recreate this project with the same configuration:

```sh
# recreate this project
bun x sv@1.7.1 create --template minimal --types ts --add prettier eslint tailwindcss="plugins:none" drizzle="database:postgresql+postgresql:postgres.js+docker:yes" --install bun ngabatik
```

## Adding features

Add features to your project with `sv add`:

```sh
npx sv add
```

For example, to add Tailwind CSS:

```sh
npx sv add tailwindcss
```

## Developing

Once you've created a project and installed dependencies with `npm install` (or `pnpm install` or `yarn`), start a development server:

```sh
npm run dev

# or start the server and open the app in a new browser tab
npm run dev -- --open
```

## Building

To create a production version of your app:

```sh
npm run build
```

You can preview the production build with `npm run preview`.

> To deploy your app, you may need to install an [adapter](https://svelte.dev/docs/kit/adapters) for your target environment.

## Database-backed partner and product flows

The application uses PostgreSQL through Drizzle ORM. For the full Docker Compose stack, copy `.env.example` to `.env`, set a private `POSTGRES_PASSWORD` using URL-safe characters, and run:

```sh
cp .env.example .env
docker compose up --build
```

Compose starts PostgreSQL, waits for it to become healthy, applies migrations, and then starts the production SvelteKit server. The app is available at `http://localhost:3000`; PostgreSQL remains accessible from the host at port `5432` by default. Override `APP_PORT` or `POSTGRES_PORT` in `.env` if those ports are already in use.

The database and uploaded product images use named volumes and survive container recreation. Stop the stack with `docker compose down`; `docker compose down -v` also permanently removes both volumes and their data.

To run the app outside Docker, use the `DATABASE_URL` in `.env` with the host address `localhost`, start the database with `docker compose up -d postgres`, then run `npm run db:migrate` and `npm run dev`. Register a partner account at `/partner/register`. Partner accounts can manage their store profile, catalogs, products, and orders; the public catalog, product details, and store pages read from the same database.

Partner product forms accept JPG, PNG, and WebP files up to 5 MB. Files are stored locally in `static/uploads` and served from `/uploads`; the directory is excluded from version control and persisted in Compose with a named volume. Use object storage instead of local files when deploying to an environment with ephemeral or multiple application instances.

Customers can submit a product order from its detail page. Orders are saved for the product's store and appear in the partner's **Pesanan** page, where the partner can update order status. Partners can also record orders received in person or by phone. NgaBatik does not process payments; partners contact customers directly to confirm payment and delivery.
