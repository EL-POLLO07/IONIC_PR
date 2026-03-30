# 📱 Contact Manager Pro

Aplicación móvil híbrida construida con **Ionic + Angular 20** para gestionar contactos personales.

## ✨ **Características**
- ✅ CRUD completo (Crear, Leer, Actualizar, Eliminar)
- ✅ Formularios reactivos con validación
- ✅ Estado de carga y manejo de errores
- ✅ UI moderna con animaciones e icons
- ✅ Backend local con json-server (persistencia)
- ✅ Responsive (web + móvil)
- ✅ Toast notifications y confirmaciones

## 🚀 **Inicio rápido**

### 1. Backend (Terminal 1)
```bash
npm install -D json-server
npx json-server --watch db.json --port 3000
```

### 2. Frontend (Terminal 2)
```bash
npm install
ionic serve
```

### 3. Abrir en browser
[http://localhost:8100](http://localhost:8100)

## 📋 **API Endpoints**
```
GET    /personas           → Lista contactos
POST   /personas           → Crear
PUT    /personas/:id       → Actualizar
DELETE /personas/:id       → Eliminar
```

## 📱 **Build para móvil**
```bash
ionic capacitor add android
ionic build
ionic capacitor sync
ionic capacitor run android
```

## 🛠 **Tecnologías**
```
Frontend: Ionic 8 + Angular 20 + Standalone Components
API: json-server (Mock REST API)
Estilos: SCSS + Gradientes + Glassmorphism
```

## 📸 **Demo**
*(Capturas de pantalla aquí)*

**Desarrollado por Cesar Developer** 🚀

