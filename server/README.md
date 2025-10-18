## Running the Backend

Before proceeding, please make sure you copy DATABASE_URL from `.env.example` to
an `.env` file. Also populate the URL with relevant fields mentioned in the
comments. Also make sure to follow instructions in `.env.example` to generate a
random string for JWT secret and paste it in.

### 1. Start Database and Express Server

```bash
npm install

./start-app.sh
```

This script:

- Builds and starts PostgreSQL container
- Builds and starts Express server container
- Runs initialisation SQL scripts (basically anything inside /sql/initialize)
- Syncs Prisma with database schema

If you make any changes to `01-init.sql` file (or to the schema), you will need
to prune the container volume for changes to take effect (run `kill.sh` and
re-initialise the setup using `./start-app.sh`)

### 2. Test Endpoints

```bash
curl http://localhost:3000/health
curl http://localhost:3000/get-users
curl http://localhost:3000/test-db
```

For easier testing setup, install REST Client (VSCode extension) by Huachao Mao.
This will "activate" the `server/endpoints.http` file allowing you to test
endpoints from the file iteself. After installing the extension, look for `Send
Request` above each request.

## Database Access

### Connect to Container

The following script (once the db container is running) will grant you access to
the db container CLI. Manual scripts inside `/sql/manual` directory will be
copied into `/manual_sql` directory inside the container.

```bash
./connect-to-container.sh
```

### Run Manual SQL

Once inside the container, you can run manual SQL using the following command.

```bash
psql -U dev -d appdb

# To run any SQL files manually
\i /manual_sql/example-queries.sql
```

## Cleanup

### Stop Everything

```bash
./kill.sh
```

### Complete Reset

Uncomment the image line in `kill.sh` for a full reset.
Bare in mind, it will build the container images from scratch next time you
start the backend.

## Troubleshooting

1. Try rm ~/.docker/config.json if docker containers are not starting properly.
