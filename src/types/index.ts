// --- ENTIDADES PRINCIPALES ---

/**
 * Representa un Libro en la base de datos.
 * Corresponde a la entidad Book del backend.
 */
export interface Book {
    id: number;
    title: string;
    author: string;
    isbn: string;
    stock: number;
    status: 'Active' | 'Decommissioned'; // Para la lógica de baja
    createdAt: string; // Fecha de creación
}

/**
 * Representa un Préstamo en la base de datos.
 * Corresponde a la entidad Loan del backend.
 */
export interface Loan {
    id: number;
    studentName: string;
    loanDate: string; // Fecha en que se prestó
    returnDate: string | null; // Null si aún no se devuelve
    status: 'Active' | 'Returned'; // Para saber si es un préstamo activo
    createdAt: string;
    bookId: number;
    bookTitle: string; // Título del libro para mostrar en la lista
}

// --- DTOs PARA CREACIÓN ---

/**
 * Datos requeridos para registrar un nuevo Libro (POST /api/Book).
 */
export interface CreateBookDto {
    title: string;
    author: string;
    isbn: string;
    stock: number;
}

/**
 * Datos requeridos para registrar un nuevo Préstamo (POST /api/Loan).
 */
export interface CreateLoanDto {
    bookId: number; // ID del libro prestado
    studentName: string;
}

// --- DTOs PARA EDICIÓN / ACTUALIZACIÓN ---

/**
 * Datos requeridos para editar un Libro existente (PUT /api/Book/{id}).
 */
export interface UpdateBookDto {
    title: string;
    author: string;
    isbn: string;
    stock: number;
}


// --- DTOs PARA OPERACIONES ESPECÍFICAS ---

/**
 * DTO para la operación de Dar de Baja a un Libro (POST /api/Book/{id}/baja).
 */
export interface DecommissionBookDto {
    reason: string; // Razón de la baja (ej: "Articulo obsoleto")
}

// DTO para la devolución de un préstamo
// (Asumiendo que el endpoint de devolución es un PUT o POST simple)
export interface ReturnLoanDto {
    // Si la devolución se hace con un simple PUT/POST al ID del préstamo,
    // este DTO podría estar vacío o solo contener un mensaje de confirmación
    // si el backend lo requiere. Dejaremos que el backend lo maneje,
    // y la llamada solo enviará la acción al ID.
}

// --- UTILIDADES ---

/**
 * Interfaz para cualquier respuesta de error o mensaje de éxito genérico.
 */
export interface MessageResponse {
    message: string;
}