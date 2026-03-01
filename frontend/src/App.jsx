import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

import Dashboard from './pages/Dashboard';
import Login from './pages/Login';
import Register from './pages/Register';
import ProjectBoard from './pages/ProjectBoard';
import Header from './components/Header';

function App() {
    return (
        <>
            <Router>
                <div className='min-h-screen bg-slate-50 text-slate-900 font-sans'>
                    <Header />
                    <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8'>
                        <Routes>
                            <Route path='/' element={<Dashboard />} />
                            <Route path='/login' element={<Login />} />
                            <Route path='/register' element={<Register />} />
                            <Route path='/project/:id' element={<ProjectBoard />} />
                        </Routes>
                    </div>
                </div>
            </Router>
            <ToastContainer />
        </>
    );
}

export default App;
