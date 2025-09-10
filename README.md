# Integración con Meta (WhatsApp Cloud API)

---

## Tecnologías

- Node.js 20
- TypeScript
- Nest
- MongoDB Local
- Websockets

---

## Requisitos

- Node.js >= 20
- npm >= 9
- MongoDB 

---

## Lista de Endpoints

| Método | Ruta          | Descripción                                                 | Protegido   |
|--------|---------------|-------------------------------------------------------------|-------------|
| POST   | /auth/login   | Genera un token JWT para autenticarse                       | ❌         |
| POST   | /message/send | Endpoint para enviar mensaje                                | ✅ JWT     |
| POST   | /webhooks/meta/messages  | simular webhook entrante                         | ❌         |

---

## Correr el proyecto localmente

1. Clonar el repositorio:
   ```bash
   git clone https://github.com/Zeta7/ws-cloud-api.git
   cd ws-cloud-api
   ```

2. Instalar dependencias:
   ```bash
   npm install
   ``` 

3. Crear archivo .env desde .env.example:
   ```bash
   PORT=
   JWT_SECRET=
   DB_URL=
   ```   

4. Crear tu base de datos y colocar la url:
   ```bash
   DB_URL=mongodb://localhost:27017/database-name
   ``` 

5. Ejecutar localmente:
   ```bash
   npm run start:dev
   ```

6. Abrir otra terminal y crear el registro del usuario con el script:
   ```bash
   npm run seed:user
   ```

7. En la misma terminal ejecutar el test del socket para estar a la escucha:
   ```bash
   npm run test:socket
   ```

---

## Uso de Endpoints

- Inicio de sesion desde `auth/login` con:
  ```json
  {
    "username": "admin",
    "password": "password"
  }
  ```

- Simula el webhook entrante `/webhooks/meta/messages` con:
  ```json
  {
    "from": "51992626260",
    "to": "51914269122",
    "body": "Hola desde cliente",
    "providerId": "providerId"
  }
  ```

Endpoint protegido con autenticación JWT:

- Header: `Authorization: Bearer <token>`
- Enviar mensaje `/messages/send` con:
  ```json
  {
    "to": "51992626260",
    "body": "Hola desde API"
  }
  ```
---

## Funcionalidades implementadas

- ✅ Integración con dos APIs externas (Meta)
- ✅ Base de datos MongoDB
- ✅ Autenticación JWT
- ✅ Socket

---

## Autor

**Edson Meza**  
Desarrollador Backend Nodejs 