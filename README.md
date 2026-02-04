# 📚 DWFS-RelatosPapel - Librería Digital

Una tienda de libros en línea construida con React, que permite a los usuarios buscar, filtrar, ver detalles de libros y realizar compras.

## 🚀 Características

- ✅ Landing page con animación de carga
- ✅ Catálogo de libros con búsqueda y filtros avanzados
- ✅ Detalle de libro con opción para agregar al carrito
- ✅ Carrito flotante desplegable
- ✅ Resumen de compra y checkout
- ✅ Pago simulado con confirmación
- ✅ Diseño responsive y moderno
- ✅ Navegación fluida con React Router

## 🛠 Tecnologías Utilizadas

- **React 18.2.0** - Librería UI
- **React Router DOM 6.22.0** - Enrutamiento
- **CSS3** - Estilos con variables y animaciones
- **JavaScript (ES6+)** - Lógica de aplicación

## 📦 Instalación Local

```bash
# Clonar el repositorio
git clone <tu-repositorio>
cd DWFS-RelatosPapel

# Instalar dependencias
npm install

# Iniciar servidor de desarrollo
npm start

# Compilar para producción
npm run build
```

## 🌐 Despliegue en Vercel

### Opción 1: Usando Git

1. **Sube tu código a GitHub**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/tu-usuario/DWFS-RelatosPapel.git
   git push -u origin main
   ```

2. **Ve a [Vercel](https://vercel.com)**
   - Haz login con tu cuenta de GitHub
   - Haz clic en "New Project"
   - Selecciona tu repositorio
   - Haz clic en "Import"
   - Vercel detectará automáticamente que es un proyecto React
   - Haz clic en "Deploy"

### Opción 2: Usando Vercel CLI

```bash
# Instalar Vercel CLI
npm install -g vercel

# Desplegar
vercel

# Para desplegar a producción
vercel --prod
```

## 📁 Estructura del Proyecto

```
src/
├── components/
│   └── Cart/
│       ├── Cart.jsx
│       └── Cart.css
├── context/
│   └── CartContext.jsx
├── hooks/
│   └── useCart.js
├── mocks/
│   └── books.mock.json
├── pages/
│   ├── BookDetail/
│   ├── Checkout/
│   ├── Home/
│   └── Landing/
├── router/
│   └── AppRouter.jsx
├── styles/
│   ├── globals.css
│   ├── variables.css
│   └── BookDetail.css
├── App.jsx
└── index.js
```

## 🔧 Variables de Entorno

Crea un archivo `.env` en la raíz del proyecto (no será subido a Git):

```env
REACT_APP_API_URL=tu_url_api
```

## 📝 Notas Importantes

- El archivo `.gitignore` está configurado para evitar subir `node_modules/`
- `vercel.json` contiene la configuración de despliegue
- Los estilos CSS están organizados con variables globales
- El carrito usa Context API para compartir estado globalmente

## 🎨 Personalización

### Variables CSS
Edita `src/styles/variables.css` para cambiar colores, espaciado y tipografía.

### Datos de Libros
Edita `src/mocks/books.mock.json` para agregar más libros.

## 📱 Responsive Design

La aplicación es totalmente responsive y funciona en:
- ✅ Móviles (< 480px)
- ✅ Tablets (480px - 1024px)
- ✅ Desktop (> 1024px)

## 🐛 Troubleshooting

### Error: "Module not found"
```bash
npm install
```

### Puerto 3000 en uso
```bash
# Linux/Mac
lsof -i :3000
kill -9 <PID>

# Windows
netstat -ano | findstr :3000
taskkill /PID <PID> /F
```

### Problemas en Vercel
- Asegúrate de que `vercel.json` esté en la raíz
- Verifica que `.gitignore` no ignore archivos necesarios
- Compila localmente: `npm run build`

## 📄 Licencia

Este proyecto es de uso educativo.

## 👤 Autor

Proyecto desarrollado para actividad de Desarrollo Web Full Stack.

---

**¿Necesitas ayuda?** Revisa la documentación oficial:
- [React Documentation](https://react.dev)
- [React Router](https://reactrouter.com)
- [Vercel Documentation](https://vercel.com/docs)
