# Despliegue en Vercel - GostCAM

## Configuración de Variables de Entorno en Vercel

Cuando despliegues en Vercel, debes configurar estas variables de entorno:

### Variables Requeridas:

```bash
# JWT
JWT_SECRET=gostcam_production_secret_key_2024

# API Python (Backend)
PYTHON_API_URL=https://apigostcam-apgfajh6c5cpgxc4.mexicocentral-01.azurewebsites.net
NEXT_PUBLIC_PYTHON_API_URL=https://apigostcam-apgfajh6c5cpgxc4.mexicocentral-01.azurewebsites.net

# Credenciales API
API_USERNAME=gostcam
API_PASSWORD=Altamirano92

# Modo API
NEXT_PUBLIC_API_MODE=python
NEXT_PUBLIC_USE_PYTHON_API=true

# Entorno
NODE_ENV=production
```

## Pasos para Desplegar:

1. **Instalar Vercel CLI (opcional)**
   ```bash
   npm i -g vercel
   ```

2. **Login en Vercel**
   ```bash
   vercel login
   ```

3. **Desplegar**
   ```bash
   vercel --prod
   ```

   O simplemente conecta tu repositorio de GitHub en https://vercel.com

4. **Configurar Variables de Entorno**
   - Ve a tu proyecto en Vercel Dashboard
   - Settings → Environment Variables
   - Agrega las variables listadas arriba

## Notas Importantes:

- **NO uses conexión directa a MySQL** desde Vercel, usa la API de Python
- La API de Python (FastAPI) ya está en Azure y tiene acceso local a la base de datos
- El modo `NEXT_PUBLIC_API_MODE=python` hace que todas las llamadas vayan a la API de Python
- Asegúrate de que la API de Python esté funcionando antes de desplegar

## Verificación Post-Despliegue:

1. Verifica que la API de Python esté accesible:
   ```bash
   curl https://apigostcam-apgfajh6c5cpgxc4.mexicocentral-01.azurewebsites.net/health
   ```

2. Abre tu app desplegada y verifica:
   - Login funciona
   - Dashboard carga
   - Equipos se muestran

## Troubleshooting:

- **Error 500 en API calls**: Verifica que PYTHON_API_URL sea correcto
- **CORS errors**: Asegúrate de que la API Python permita requests desde tu dominio Vercel
- **Auth no funciona**: Verifica JWT_SECRET y credenciales API
