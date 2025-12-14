import { useState, useEffect } from 'react';
import { loanService } from '../services/loanService';
import { bookService } from '../services/bookService'; 
import type { Loan, CreateLoanDto, Book, MessageResponse } from '../types';
import Message from '../componets/Message';

const LoansPage = () => {
  const [loans, setLoans] = useState<Loan[]>([]);
  const [availableBooks, setAvailableBooks] = useState<Book[]>([]); 
  const [message, setMessage] = useState<{ type: 'success' | 'error' | ''; text: string }>({ type: '', text: '' });
  const [formData, setFormData] = useState<CreateLoanDto>({
    bookId: 0,
    studentName: '',
  });

  useEffect(() => {
    loadLoans();
    loadAvailableBooks();
  }, []);

  
  const loadLoans = async () => {
    try {
      
      const data = await loanService.getAllActive(); 
      setLoans(data);
    } catch {
      showMessage('error', 'Error al cargar préstamos activos.');
    }
  };

  const loadAvailableBooks = async () => {
    try {
      
      const data = await bookService.getAll(); 
      setAvailableBooks(data);
    } catch {
      showMessage('error', 'Error al cargar libros disponibles.');
    }
  };

  const showMessage = (type: 'success' | 'error', text: string) => {
    setMessage({ type, text });
    setTimeout(() => setMessage({ type: '', text: '' }), 5000); 
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const value = e.target.name === 'bookId' ? parseInt(e.target.value) : e.target.value;
    setFormData({ ...formData, [e.target.name]: value });
  };

  
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await loanService.create(formData);
      showMessage('success', 'Préstamo registrado con éxito.');
      clearForm();
      loadLoans(); 
      loadAvailableBooks(); 
    } catch (error: any) {
      
      const errorMessage = error.response?.data?.message || 'Error al registrar préstamo. Verifique el stock del libro.';
      showMessage('error', errorMessage);
    }
  };

  
  const handleReturn = async (id: number) => {
    if (!confirm('¿Confirmar la devolución de este préstamo?')) return;
    try {
    
      const response: MessageResponse = await loanService.returnLoan(id);
      showMessage('success', response.message || 'Préstamo devuelto correctamente.');
      
      loadLoans(); 
      loadAvailableBooks(); 
    } catch {
      showMessage('error', 'Error al procesar la devolución.');
    }
  };

  const clearForm = () => {
    setFormData({ bookId: 0, studentName: '' });
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('es-ES');
  };

  
  const inputClass = "w-full px-4 py-2.5 border border-gray-200 rounded-lg text-sm bg-gray-50 text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent focus:bg-white transition-all duration-200";
  const selectClass = "w-full px-4 py-2.5 border border-gray-200 rounded-lg text-sm bg-gray-50 text-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent focus:bg-white transition-all duration-200 disabled:bg-gray-100 disabled:cursor-not-allowed";
  const labelClass = "block text-sm font-semibold text-gray-600 mb-2";
  const btnPrimary = "px-6 py-2.5 bg-blue-600 text-white font-semibold text-sm rounded-lg hover:bg-blue-700 hover:shadow-lg hover:-translate-y-0.5 transition-all duration-200 uppercase tracking-wide";
  const btnReturn = "px-3 py-1.5 bg-green-500 text-white text-xs font-semibold rounded-md hover:bg-green-600 transition-colors";
  const btnSecondary = "px-6 py-2.5 bg-gray-500 text-white font-semibold text-sm rounded-lg hover:bg-gray-600 hover:shadow-lg hover:-translate-y-0.5 transition-all duration-200 uppercase tracking-wide";

  return (
    <div>
      <h1 className="text-3xl font-bold text-white mb-6 drop-shadow-md">Módulo de Préstamos</h1>

      <Message type={message.type} text={message.text} />

     
      <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
        <h3 className="text-lg font-semibold text-gray-800 pb-4 mb-5 border-b-2 border-blue-500">
          Nuevo Préstamo
        </h3>
        <form onSubmit={handleSubmit}>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <div>
              <label className={labelClass}>Libro (Stock disponible)</label>
              <select
                name="bookId"
                value={formData.bookId}
                onChange={handleChange}
                required
                className={selectClass}
                disabled={availableBooks.length === 0}
              >
                <option value={0}>Seleccionar libro...</option>
                {availableBooks.map((book) => (
                  <option key={book.id} value={book.id}>
                    {book.title} (Stock: {book.stock})
                  </option>
                ))}
              </select>
              {availableBooks.length === 0 && <p className="mt-2 text-xs text-red-500">No hay libros con stock para prestar.</p>}
            </div>
            <div>
              <label className={labelClass}>Nombre del Estudiante</label>
              <input
                type="text"
                name="studentName"
                value={formData.studentName}
                onChange={handleChange}
                placeholder="Juan Pérez"
                required
                className={inputClass}
              />
            </div>
          </div>
          <div className="flex gap-3 mt-6">
            <button type="submit" className={btnPrimary} disabled={availableBooks.length === 0}>
              Registrar Préstamo
            </button>
            <button type="button" className={btnSecondary} onClick={clearForm}>
              Limpiar
            </button>
          </div>
        </form>
      </div>

      {/* Tabla de Listado de Préstamos Activos */}
      {loans.length > 0 && (
        <div className="bg-white rounded-xl shadow-lg overflow-hidden">
          <table className="w-full">
            <thead>
              <tr className="bg-blue-600 text-white">
                <th className="px-5 py-4 text-left text-xs font-semibold uppercase tracking-wider">ID</th>
                <th className="px-5 py-4 text-left text-xs font-semibold uppercase tracking-wider">Libro</th>
                <th className="px-5 py-4 text-left text-xs font-semibold uppercase tracking-wider">Estudiante</th>
                <th className="px-5 py-4 text-left text-xs font-semibold uppercase tracking-wider">Fecha Préstamo</th>
                <th className="px-5 py-4 text-left text-xs font-semibold uppercase tracking-wider">Estado</th>
                <th className="px-5 py-4 text-left text-xs font-semibold uppercase tracking-wider">Acciones</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {loans.map((loan) => (
                <tr key={loan.id} className="hover:bg-gray-50 transition-colors duration-150">
                  <td className="px-5 py-4 text-sm text-gray-700">{loan.id}</td>
                  <td className="px-5 py-4 text-sm text-gray-800 font-medium">{loan.bookTitle}</td>
                  <td className="px-5 py-4 text-sm text-gray-600">{loan.studentName}</td>
                  <td className="px-5 py-4 text-sm text-gray-600">{formatDate(loan.loanDate)}</td>
                  <td className="px-5 py-4 text-sm">
                    <span className="inline-flex px-3 py-1 rounded-full text-xs font-semibold bg-blue-100 text-blue-700">
                      {loan.status === 'Active' ? 'Activo' : 'Desconocido'}
                    </span>
                  </td>
                  <td className="px-5 py-4">
                    <div className="flex gap-2 flex-wrap">
                      {loan.status === 'Active' && (
                        // Botón para Devolver Préstamo 
                        <button onClick={() => handleReturn(loan.id)} className={btnReturn}>
                          Devolver
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {loans.length === 0 && (
        <div className="text-center py-12 text-white/90 bg-white/10 rounded-xl backdrop-blur-sm">
          <p className="text-lg">No hay préstamos activos registrados.</p>
        </div>
      )}
    </div>
  );
};

export default LoansPage;