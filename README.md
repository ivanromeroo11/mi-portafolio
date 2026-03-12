# Mi Portafolio Profesional

Un portafolio moderno y responsive para desarrolladores, construido con React y Vite.

## 🚀 Características

- **Diseño Moderno**: Interfaz limpia y profesional con animaciones suaves
- **Responsive**: Adaptado a todos los dispositivos (desktop, tablet, móvil)
- **Secciones Completas**:
  - Hero/Presentación
  - Sobre Mí
  - Habilidades Técnicas
  - Proyectos
  - Formulario de Contacto
- **Navegación Suave**: Scroll suave entre secciones
- **Optimizado**: Construido con Vite para máximo rendimiento

## 🛠️ Tecnologías Utilizadas

- **React 19** - Biblioteca de JavaScript
- **Vite** - Herramienta de construcción rápida
- **CSS3** - Estilos modernos con variables CSS y grid/flexbox
- **JavaScript ES6+** - Funcionalidades modernas

## 📦 Instalación y Uso

1. **Clonar el repositorio**:
   ```bash
   git clone tu-repositorio
   cd portfolio
   ```

2. **Instalar dependencias**:
   ```bash
   npm install
   ```

3. **Ejecutar en desarrollo**:
   ```bash
   npm run dev
   ```

4. **Construir para producción**:
   ```bash
   npm run build
   ```

5. **Previsualizar build**:
   ```bash
   npm run preview
   ```

## 🎨 Personalización

### Información Personal
Edita los siguientes archivos para personalizar tu portafolio:

1. **Hero Section** (`src/components/Hero.jsx`):
   - Cambia "Tu Nombre" por tu nombre real
   - Actualiza la descripción profesional

2. **About Section** (`src/components/About.jsx`):
   - Personaliza la biografía
   - Actualiza las estadísticas (años de experiencia, proyectos, etc.)

3. **Skills Section** (`src/components/Skills.jsx`):
   - Modifica las habilidades técnicas
   - Ajusta los porcentajes de competencia

4. **Projects Section** (`src/components/Projects.jsx`):
   - Añade tus proyectos reales
   - Incluye enlaces a GitHub y demos en vivo

5. **Contact Section** (`src/components/Contact.jsx`):
   - Actualiza tu información de contacto
   - Configura los enlaces a redes sociales

### Colores y Estilos
Los colores principales se definen en `src/App.css` usando variables CSS:
```css
:root {
  --primary-color: #2563eb;
  --secondary-color: #64748b;
  --accent-color: #f59e0b;
  /* ... más variables */
}
```

### Imágenes
- **Foto de perfil**: Reemplaza el placeholder en el componente Hero
- **Proyectos**: Añade imágenes de tus proyectos en la carpeta `public/images/`

## 📱 Responsive Design

El portafolio está completamente optimizado para:
- **Desktop**: Pantallas grandes (1200px+)
- **Tablet**: Pantallas medianas (768px - 1199px)
- **Mobile**: Pantallas pequeñas (menos de 768px)

## 🚀 Deployment

### Netlify
1. Construye el proyecto: `npm run build`
2. Sube la carpeta `dist` a Netlify
3. Configura el dominio personalizado (opcional)

### Vercel
1. Conecta tu repositorio de GitHub
2. Vercel detectará automáticamente la configuración de Vite
3. Deploy automático en cada push

### GitHub Pages
1. Instala gh-pages: `npm install --save-dev gh-pages`
2. Añade al package.json:
   ```json
   "homepage": "https://tu-usuario.github.io/portfolio",
   "scripts": {
     "predeploy": "npm run build",
     "deploy": "gh-pages -d dist"
   }
   ```
3. Deploy: `npm run deploy`

## ✨ Próximas Mejoras

- [ ] Modo oscuro/claro
- [ ] Animaciones con Framer Motion
- [ ] Blog integrado
- [ ] Múltiples idiomas
- [ ] Analytics
- [ ] SEO mejorado

## 📧 Contacto

Si necesitas ayuda con la personalización o tienes preguntas:

- **Email**: tu.email@ejemplo.com
- **LinkedIn**: [Tu Perfil](https://linkedin.com/in/tu-perfil)
- **GitHub**: [Tu GitHub](https://github.com/tu-usuario)

---

⭐ **¡No olvides darle una estrella al repo si te gustó!**
