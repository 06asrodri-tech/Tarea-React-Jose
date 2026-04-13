# 📰 React API Challenge – Publicaciones tipo Blog

## 📌 Descripción

Este proyecto consiste en una aplicación desarrollada en React que consume una API externa para mostrar publicaciones dinámicas en formato de tarjetas, similar a un blog o estilo Tumblr.

El objetivo principal fue practicar el uso de:

* Hooks de React (`useState`, `useEffect`)
* Consumo de APIs
* Renderizado dinámico de datos
* Estilización con CSS

---

## 🚀 Funcionalidades

* 🔄 Consumo de datos desde una API externa
* 📝 Renderizado de publicaciones (título + contenido)
* ⏳ Estado de carga ("Cargando publicaciones...")
* ❌ Manejo de errores en la petición
* 🃏 Visualización en tarjetas (cards)

---

## 🌐 API utilizada

Se utilizó la API pública:

https://fakerapi.it/

Endpoint:

```
https://fakerapi.it/api/v1/texts?_quantity=10&_locale=es_ES
```

---

## 🛠️ Tecnologías utilizadas

* React
* JavaScript (ES6+)
* CSS
* Vite (entorno de desarrollo)
* Bootstrap (parcialmente utilizado para estilos base)

---

## 🧠 Aprendizajes

Durante el desarrollo de este proyecto se trabajó en:

* Uso de `useEffect` para ejecutar llamadas a APIs
* Manejo de estados con `useState`
* Renderizado de listas con `.map()`
* Uso de `key` en componentes dinámicos
* Manejo de errores en peticiones HTTP
* Estilización de componentes con CSS

---

## ⚠️ Dificultades encontradas

* Problemas con la distribución de las tarjetas (layout)
* Conflictos entre estilos propios y Bootstrap
* Ajustes en CSS para lograr el diseño deseado

Estas dificultades permitieron profundizar en el comportamiento de CSS (Grid, Flexbox y estilos heredados).

---

## 📷 Estado actual del proyecto

El proyecto se encuentra funcional en cuanto a:

* Consumo de API
* Renderizado de datos

El diseño visual fue parcialmente implementado y puede seguir mejorándose en futuras iteraciones.

---

## 📦 Instalación y uso

1. Clonar el repositorio:

```
git clone <URL_DEL_REPOSITORIO>
```

2. Instalar dependencias:

```
npm install
```

3. Ejecutar el proyecto:

```
npm run dev
```

---

## ✨ Mejoras futuras

* Mejorar el diseño visual (layout en grid más avanzado)
* Añadir responsive design completo
* Incorporar animaciones
* Crear navegación entre páginas

---

## 👤 Autor

Proyecto desarrollado por Alexander Andrés como parte de un desafío de aprendizaje en React.
