# API COPEREX - Empresas Interfer

## Autenticación

Todos los endpoints requieren autenticación con JWT de administrador. Agrega el token en el header:

```
Authorization: Bearer <adminToken>
```

---

## Endpoints principales

### 1. Login de administrador

**POST** `/coperex/api/v1/auth/login`

**Body (raw, JSON):**
```
{
  "email": "admin@coperex.com",
  "password": "tu_contraseña"
}
```

---

### 2. Registrar empresa

**POST** `/coperex/api/v1/companies`

**Body (raw, JSON):**
```
{
  "businessName": "Corporacion Ejemplo, S.A.",
  "commercialName": "Ejemplo Interfer",
  "taxId": "1234567-8",
  "category": "Exportacion",
  "impactLevel": "alto",
  "yearsInMarket": 12,
  "sector": "Alimentos",
  "email": "contacto@ejemplo.com",
  "phone": "5555-5555",
  "contactName": "Maria Lopez",
  "contactPosition": "Gerente Comercial",
  "address": "Zona 10, Ciudad de Guatemala",
  "municipality": "Guatemala",
  "department": "Guatemala",
  "boothInterest": true,
  "notes": "Empresa interesada en ubicacion premium"
}
```

---

### 3. Listar empresas (con filtros)

**GET** `/coperex/api/v1/companies`

**Query params opcionales:**
- `search` (string)
- `category` (string)
- `impactLevel` (bajo|medio|alto)
- `minYears` (número)
- `maxYears` (número)
- `alphabetical` (az|za)
- `page` (número)
- `limit` (número)

**Ejemplo:**
```
/coperex/api/v1/companies?category=Exportacion&impactLevel=alto&alphabetical=az
```

---

### 4. Obtener empresa por ID

**GET** `/coperex/api/v1/companies/{id}`

---

### 5. Actualizar empresa

**PUT** `/coperex/api/v1/companies/{id}`

**Body (raw, JSON):** (solo los campos a actualizar)
```
{
  "impactLevel": "medio",
  "yearsInMarket": 13,
  "notes": "Actualizacion desde panel administrativo",
  "status": "activo"
}
```

---

### 6. Exportar reporte Excel

**GET** `/coperex/api/v1/companies/export/excel`

**Query params opcionales:** (igual que en listar empresas)

**Respuesta:**
- Descarga directa del archivo Excel con la información filtrada de empresas.

---

## Notas
- Todos los endpoints requieren el header `Authorization` con el token JWT de administrador.
- Los campos pueden variar según la validación definida en el backend.
- Para pruebas en Postman, usa el body en formato raw (JSON) y agrega el token en los headers.
