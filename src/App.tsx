import { Routes, Route, Navigate } from 'react-router-dom';

import Navbar from './componets/Navbar';

import BooksPage from './pages/BooksPage';

import LoansPage from './pages/LoansPage';  



function App() {

  return (

    <div className="min-h-screen bg-gradient-to-br from-slate-700 via-slate-800 to-slate-900">

      <Navbar />

     

      <main className="w-full px-4 sm:px-6 lg:px-12 py-8">

        <Routes>

         

          

          <Route path="/" element={<Navigate to="/books" replace />} />



          

          <Route path="/books" element={<BooksPage />} />

         

          

          <Route path="/loans" element={<LoansPage />} />



          <Route path="*" element={

            <div className="text-center py-12 text-white">

              <h1 className="text-4xl font-bold mb-4">404</h1>

              <p className="text-lg">La página solicitada no existe en la Biblioteca.</p>

            </div>

          } />

         

        </Routes>

      </main>

    </div>

  );

}



export default App;