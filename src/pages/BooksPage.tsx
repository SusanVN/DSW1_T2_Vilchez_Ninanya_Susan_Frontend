import { useState, useEffect } from 'react';
import { bookService } from '../services/bookService';
import type { 
    Book, 
    CreateBookDto, 
    UpdateBookDto, 
    DecommissionBookDto, 
    MessageResponse 
} from '../types';
import Message from '../componets/Message';

const BooksPage = () => {
  const [books, setBooks] = useState<Book[]>([]);
  const [message, setMessage] = useState<{ type: 'success' | 'error' | ''; text: string }>({ type: '', text: '' });
  const [isEditing, setIsEditing] = useState(false);
  const [currentId, setCurrentId] = useState<number | null>(null);
  const [formData, setFormData] = useState<CreateBookDto>({
    title: '',
    author: '',
    isbn: '',
    stock: 0,
  });

  useEffect(() => {
    loadBooks();
  }, []);

  
  const loadBooks = async () => {
    try {
      const data = await bookService.getAll();
      setBooks(data);
    } catch {
      showMessage('error', 'Error al cargar libros. Verifique que la API esté encendida.');
    }
  };

  const showMessage = (type: 'success' | 'error', text: string) => {
    setMessage({ type, text });
    setTimeout(() => setMessage({ type: '', text: '' }), 5000); 
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.name === 'stock' ? parseInt(e.target.value) : e.target.value;
    setFormData({ ...formData, [e.target.name]: value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (isEditing && currentId) {
        
        const updateData: UpdateBookDto = {
            title: formData.title,
            author: formData.author,
            isbn: formData.isbn,
            stock: formData.stock,
        }
        await bookService.update(currentId, updateData);
        showMessage('success', 'Libro actualizado correctamente.');
      } else {
        
        await bookService.create(formData);
        showMessage('success', 'Libro registrado con éxito.');
      }
      clearForm();
      loadBooks();
    } catch (error) {
      showMessage('error', 'Error al guardar el libro. Revise los datos.');
    }
  };

  const handleEdit = (book: Book) => {
    setFormData({
      title: book.title,
      author: book.author,
      isbn: book.isbn,
      stock: book.stock,
    });
    setCurrentId(book.id);
    setIsEditing(true);
  };

  const handleDecommission = async (id: number) => {
    const reason = prompt('Escriba la razón de la baja (ej: Obsoleto, Dañado):');
    if (!reason) return;

    try {
        const data: DecommissionBookDto = { reason: reason };
        const response: MessageResponse = await bookService.decommission(id, data);
        
        showMessage('success', response.message); 
        loadBooks(); 
    } catch (error: any) {
        const errorMessage = error.response?.data?.message || 'Error al dar de baja el libro. Verifique el stock.';
        showMessage('error', errorMessage);
    }
  };

  const clearForm = () => {
    setFormData({ title: '', author: '', isbn: '', stock: 0 });
    setCurrentId(null);
    setIsEditing(false);
  };

  const inputClass = "w-full px-4 py-2.5 border border-gray-200 rounded-lg text-sm bg-gray-50 text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent focus:bg-white transition-all duration-200";
  const labelClass = "block text-sm font-semibold text-gray-600 mb-2";
  const btnPrimary = "px-6 py-2.5 bg-blue-600 text-white font-semibold text-sm rounded-lg hover:bg-blue-700 hover:shadow-lg hover:-translate-y-0.5 transition-all duration-200 uppercase tracking-wide";
  const btnDecommission = "px-3 py-1.5 bg-red-600 text-white text-xs font-semibold rounded-md hover:bg-red-700 transition-colors";
  const btnEdit = "px-3 py-1.5 bg-cyan-500 text-white text-xs font-semibold rounded-md hover:bg-cyan-600 transition-colors";
  const btnSecondary = "px-6 py-2.5 bg-gray-500 text-white font-semibold text-sm rounded-lg hover:bg-gray-600 hover:shadow-lg hover:-translate-y-0.5 transition-all duration-200 uppercase tracking-wide";

  return (
    <div>
      <h1 className="text-3xl font-bold text-white mb-6 drop-shadow-md">Módulo de Libros</h1>

      <Message type={message.type} text={message.text} />

      {/* Formulario  */}
      <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
        <h3 className="text-lg font-semibold text-gray-800 pb-4 mb-5 border-b-2 border-blue-500">
          {isEditing ? 'Editar Libro' : 'Nuevo Libro'}
        </h3>
        <form onSubmit={handleSubmit}>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-5">
            <div>
              <label className={labelClass}>Título</label>
              <input type="text" name="title" value={formData.title} onChange={handleChange} placeholder="Cien Años de Soledad" required className={inputClass} />
            </div>
            <div>
              <label className={labelClass}>Autor</label>
              <input type="text" name="author" value={formData.author} onChange={handleChange} placeholder="Gabriel García Márquez" required className={inputClass} />
            </div>
            <div>
              <label className={labelClass}>ISBN</label>
              <input type="text" name="isbn" value={formData.isbn} onChange={handleChange} placeholder="978-XXXX-XXXX-X" required className={inputClass} />
            </div>
            <div>
              <label className={labelClass}>Stock Inicial</label>
              <input type="number" name="stock" value={formData.stock} onChange={handleChange} min="0" required className={inputClass} />
            </div>
          </div>
          <div className="flex gap-3 mt-6">
            <button type="submit" className={btnPrimary}>
              {isEditing ? 'Actualizar' : 'Guardar'}
            </button>
            <button type="button" className={btnSecondary} onClick={clearForm}>
              Limpiar
            </button>
          </div>
        </form>
      </div>

      {/* Tabla de Listado */}
      {books.length > 0 && (
        <div className="bg-white rounded-xl shadow-lg overflow-hidden">
          <table className="w-full">
            <thead>
              <tr className="bg-blue-600 text-white">
                <th className="px-5 py-4 text-left text-xs font-semibold uppercase tracking-wider">ID</th>
                <th className="px-5 py-4 text-left text-xs font-semibold uppercase tracking-wider">Título</th>
                <th className="px-5 py-4 text-left text-xs font-semibold uppercase tracking-wider">Autor</th>
                <th className="px-5 py-4 text-left text-xs font-semibold uppercase tracking-wider">ISBN</th>
                <th className="px-5 py-4 text-left text-xs font-semibold uppercase tracking-wider">Stock Disponible</th>
                <th className="px-5 py-4 text-left text-xs font-semibold uppercase tracking-wider">Acciones</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {books.map((book) => (
                <tr key={book.id} className="hover:bg-gray-50 transition-colors duration-150">
                  <td className="px-5 py-4 text-sm text-gray-700">{book.id}</td>
                  <td className="px-5 py-4 text-sm text-gray-800 font-medium">{book.title}</td>
                  <td className="px-5 py-4 text-sm text-gray-600">{book.author}</td>
                  <td className="px-5 py-4 text-sm text-gray-600">{book.isbn}</td>
                  <td className="px-5 py-4 text-sm">
                    <span className={`inline-flex items-center justify-center px-3 py-1 rounded-full font-medium ${book.stock > 0 ? 'bg-green-100 text-green-600' : 'bg-red-100 text-red-600'}`}>
                      {book.stock}
                    </span>
                  </td>
                  <td className="px-5 py-4">
                    <div className="flex gap-2 flex-wrap">
                      <button onClick={() => handleEdit(book)} className={btnEdit}>
                        Editar
                      </button>
                      {/* Botón para Dar de Baja  */}
                      <button onClick={() => handleDecommission(book.id)} className={btnDecommission}>
                        Dar Baja
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {books.length === 0 && (
        <div className="text-center py-12 text-white/90 bg-white/10 rounded-xl backdrop-blur-sm">
          <p className="text-lg">No hay libros activos registrados.</p>
        </div>
      )}
    </div>
  );
};

export default BooksPage;