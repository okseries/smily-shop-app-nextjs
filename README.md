# 🛍️ Smily Shop - Frontend

Frontend de tienda online desarrollado con Next.js 14, TypeScript y Tailwind CSS que consume una API REST externa desarrollada en .NET 9.

## 🚀 Características

- **Frontend Moderno**: Next.js 14 con App Router
- **TypeScript**: Tipado fuerte para mejor desarrollo
- **Tailwind CSS**: Diseño responsivo y moderno
- **Zustand**: Gestión de estado simple y eficiente
- **Carrito Persistente**: Almacenamiento local del carrito
- **API REST**: Consumo de API externa en .NET 9
- **Autenticación JWT**: Sistema de login simple
- **Responsive Design**: Optimizado para móviles y desktop

## 📋 Prerrequisitos

- Node.js 18+ 
- API Backend en .NET 9 ejecutándose en `http://localhost:5100`

## 🛠️ Instalación

1. **Clonar el repositorio**
   ```bash
   git clone [URL_DEL_REPO]
   cd next-smily-shop
   ```

2. **Instalar dependencias**
   ```bash
   npm install
   ```

3. **Configurar variables de entorno**
   
   Crea un archivo `.env.local` en la raíz del proyecto:
   ```env
   # URL de la API externa
   NEXT_PUBLIC_API_URL=http://localhost:5100
   
   # URL base del frontend
   NEXT_PUBLIC_URL=http://localhost:3000
   ```

4. **Ejecutar la aplicación**
   ```bash
   npm run dev
   ```

   La aplicación estará disponible en: `http://localhost:3000`

## 🏗️ Estructura del Proyecto

```
src/
├── app/                 # App Router de Next.js
├── components/          # Componentes reutilizables
├── interfaces/          # Tipos TypeScript para la API
├── services/           # Servicios para consumir la API
├── store/              # Gestión de estado con Zustand
├── utils/              # Utilidades y helpers
└── lib/                # Configuraciones y librerías
```

## 📚 API Endpoints Consumidos

El frontend consume los siguientes endpoints de la API:

### Productos
- `GET /api/producto` - Obtener todos los productos
- `GET /api/producto/{id}` - Obtener producto por ID (con tallas)
- `GET /api/producto/categoria/{categoriaId}` - Filtrar por categoría
- `GET /api/producto/genero/{generoId}` - Filtrar por género

### Autenticación
- `POST /api/usuario/register` - Registrar nuevo usuario
- `POST /api/usuario/login` - Iniciar sesión

### Categorías y Géneros
- `GET /api/categoria` - Obtener categorías
- `GET /api/genero` - Obtener géneros

### Órdenes
- `POST /api/Orden` - Crear nueva orden
- `GET /api/Orden/usuario/{userId}` - Órdenes del usuario

## 🎯 Funcionalidades Principales

### Para Clientes
- ✅ **Catálogo de Productos**: Navegación por productos con filtros
- ✅ **Detalle de Producto**: Información completa, tallas disponibles
- ✅ **Carrito de Compras**: Agregar, modificar, eliminar productos
- ✅ **Autenticación**: Registro e inicio de sesión
- ✅ **Checkout Simulado**: Proceso de compra simplificado
- ✅ **Historial de Órdenes**: Ver órdenes anteriores
- ✅ **Búsqueda**: Buscar productos por nombre o tags
- ✅ **Responsive**: Optimizado para móviles

### Tecnologías de Gestión de Estado
- **Zustand**: Carrito de compras persistente
- **Local Storage**: Autenticación y datos del usuario
- **React Hook Form**: Formularios optimizados
- **Axios**: Comunicación con la API

## 💳 Sistema de Pagos (Simulado)

El sistema de pagos está **completamente simulado** para demostración:

- Métodos disponibles: Efectivo, Tarjeta de Crédito, Tarjeta de Débito, Transferencia
- No se procesan pagos reales
- ITEBIS calculado automáticamente (18%)
- Genera número de orden simulado

## 🛒 Flujo de Compra

1. **Explorar Productos** → Catálogo con filtros
2. **Seleccionar Producto** → Elegir talla y cantidad
3. **Agregar al Carrito** → Gestión de productos
4. **Iniciar Sesión** → Autenticación requerida
5. **Checkout** → Datos de envío y método de pago
6. **Confirmar Orden** → Simulación de pago
7. **Orden Creada** → Confirmación con número de orden

## 🎨 Interfaces TypeScript

El proyecto incluye interfaces completamente tipadas para:

```typescript
// Ejemplos principales
interface Producto {
  id: number;
  nombre: string;
  precio: number;
  stock: number;
  tallas?: ProductoTalla[];
  // ... más propiedades
}

interface CartProduct {
  id: number;
  nombre: string;
  precio: number;
  cantidad: number;
  talla: string;
  image: string;
}

interface Usuario {
  id: number;
  nombre: string;
  correo: string;
  // ... más propiedades
}
```

## 🔧 Scripts Disponibles

```bash
# Desarrollo
npm run dev          # Ejecutar en modo desarrollo
npm run dev:turbo    # Desarrollo con Turbo

# Producción
npm run build        # Construir para producción
npm start            # Ejecutar build de producción

# Calidad de código
npm run lint         # Ejecutar ESLint
```

