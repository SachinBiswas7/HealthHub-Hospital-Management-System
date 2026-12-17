# Optional PHP/MySQL registration example

The original coursework included a PHP/MySQL signup attempt. This replacement example uses environment-based database credentials, parameterized SQL and password hashing instead of storing plaintext passwords. It is **separate from the public static demo**: the browser forms do not contact this endpoint.

Requirements: PHP 8+ with PDO MySQL, MySQL and a dedicated local database user with INSERT permission on `healthhub_demo.users`. Run the schema as a database administrator, then configure your local user. Do not commit credentials.

Example for Bash (replace the placeholders locally):

```bash
mysql -u YOUR_ADMIN -p < backend/schema.sql
export DB_HOST=127.0.0.1
export DB_NAME=healthhub_demo
export DB_USER=YOUR_LOCAL_DB_USER
export DB_PASSWORD=YOUR_LOCAL_DB_PASSWORD
php -S 127.0.0.1:8001 -t backend
```

From a separate terminal:

```bash
curl -X POST http://127.0.0.1:8001/register.php \
  --data-urlencode 'name=Demo User' \
  --data-urlencode 'email=demo@example.com' \
  --data-urlencode 'password=fictional-demo-password'
```

This optional example is not a complete authentication system. It does not include login sessions, password reset, email verification, rate limiting or a clinical data security architecture. Do not use in production or enter real patient data. GitHub Pages hosts static files and does not execute PHP.
