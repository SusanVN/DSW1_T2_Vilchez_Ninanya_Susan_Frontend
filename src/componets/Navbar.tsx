import { Link, useLocation } from 'react-router-dom';

const Navbar = () => {
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path;

  const linkBaseClass = "px-5 py-2.5 rounded-full font-medium text-sm transition-all duration-200";
  const linkActiveClass = "bg-blue-600 text-white shadow-lg";
  const linkInactiveClass = "text-gray-600 hover:bg-blue-600 hover:text-white";

  return (
    <nav className="bg-white shadow-md">
      <div className="flex items-center justify-between h-16 px-6 lg:px-12">
        
        {/* Título  */}
        <div className="flex items-center gap-2">
          <span className="text-2xl">📚</span> 
          <span className="text-xl font-bold text-blue-600">
            Biblioteca Universitaria
          </span>
        </div>
        
        {/* Enlaces  */}
        <div className="flex items-center gap-2">
          
          {/* Módulo*/}
          <Link
            to="/books"
            className={`${linkBaseClass} ${isActive('/books') ? linkActiveClass : linkInactiveClass}`}
          >
            Libros
          </Link>
          
          {/* Módulo de Préstamos  */}
          <Link
            to="/loans"
            className={`${linkBaseClass} ${isActive('/loans') ? linkActiveClass : linkInactiveClass}`}
          >
            Préstamos
          </Link>
          
          {/* módulo de inicio simple */}
          <Link
            to="/"
            className={`${linkBaseClass} ${isActive('/') ? linkActiveClass : linkInactiveClass}`}
          >
            Inicio
          </Link>

        </div>
      </div>
    </nav>
  );
};

export default Navbar;
