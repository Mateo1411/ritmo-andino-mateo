# Academia de Baile - frontend

Autor: Mateo Alejandro Cossio Herrera.

Ejecuta `npm install` y `npm run dev` en esta carpeta. Copia el backend PHP a `C:\xampp\htdocs\academia-baile-api`, enciende Apache y MySQL en XAMPP, y configura `config.php` en el backend. El frontend espera la API en `http://localhost/academia-baile-api`; para otra URL crea `.env.local` a partir de `.env.example` y cambia `VITE_API_URL`.

Prueba el login con el usuario y contraseña que configuraste al preparar los usuarios. El JWT se recibe de la API, se conserva en `localStorage` y se envía como Bearer token; al cerrar sesión se elimina del navegador. La API también comprueba el rol en cada petición de escritura.
