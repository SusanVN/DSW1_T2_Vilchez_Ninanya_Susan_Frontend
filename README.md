# Biblioteca Universitaria – Frontend

Aplicación **Frontend Web** desarrollada con **React y TypeScript** para la gestión de una **Biblioteca Universitaria**.  
El sistema permite administrar **libros** y **préstamos**, consumiendo una **API REST** externa y aplicando buenas prácticas de desarrollo frontend moderno.

La aplicación está diseñada con un enfoque modular, escalable y orientado a la experiencia del usuario, ofreciendo una interfaz clara, responsiva y fácil de usar.

---

## Tecnologías Utilizadas

- ⚛️ **React**
- 🟦 **TypeScript**
- ⚡ **Vite**
- 🎨 **Tailwind CSS**
- 🌐 **Axios**
- 🔀 **React Router DOM**

---

## Objetivo del Proyecto

El objetivo principal de este proyecto es proporcionar una interfaz web que permita:

- Gestionar el catálogo de libros de una biblioteca.
- Controlar el préstamo y devolución de libros.
- Garantizar reglas básicas de negocio como el control de stock.
- Facilitar la interacción con un backend independiente mediante una API REST.

---

## Estructura del Proyecto

src/
│── components/ # Componentes reutilizables (Navbar, Message)
│── pages/ # Vistas principales del sistema
│ ├── BooksPage
│ └── LoansPage
│── services/ # Comunicación con la API (Axios)
│── types/ # Interfaces y DTOs TypeScript
│── App.tsx # Configuración de rutas
│── main.tsx # Punto de entrada de la aplicación


## Módulo de Libros

Funcionalidades disponibles:

- Listado de libros con información detallada:
  - Título
  - Autor
  - ISBN
  - Stock disponible
-  Registro de nuevos libros
-  Edición de libros existentes
-  Dar de baja libros
-  Mensajes visuales de éxito y error para cada acción

---

## Módulo de Préstamos

Funcionalidades disponibles:

- Listado de préstamos activos
- Registro de nuevos préstamos
- Selección de libros con stock disponible
- Devolución de préstamos activos
- Mensajes de error cuando no hay stock disponible

---

## Comunicación con el Backend

El frontend consume una **API REST** externa mediante **Axios**.

