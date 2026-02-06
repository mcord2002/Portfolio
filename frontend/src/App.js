import React from 'react';
import { Route, Routes } from 'react-router-dom';
import Home from './componet/Home/Home';
import Register from './componet/Register/Register';
import Login from './componet/Login/Login';
import UserProfilr from './componet/UserProfile/UserProfile';
import UpdateProfile from './componet/UpdateProfile/UpdateProfile';

// Portfolio Components
import Portfolio from './componet/Portfolio/Portfolio';

// Admin Components
import AdminRegister from './componet/Admin/AdminRegister';
import AdminLogin from './componet/Admin/AdminLogin';
import AdminDashboard from './componet/Admin/AdminDashboard';
import AdminProjects from './componet/Admin/AdminProjects';
import AdminServices from './componet/Admin/AdminServices';
import AdminMessages from './componet/Admin/AdminMessages';
import AdminTestimonials from './componet/Admin/AdminTestimonials';
import AdminProfile from './componet/Admin/AdminProfile';

function App() {
  return (
    <div>
      <Routes>
        {/* Portfolio Routes */}
        <Route path='/' element={<Portfolio />} />
        
        {/* Admin Routes */}
        <Route path='/admin/register' element={<AdminRegister />} />
        <Route path='/admin/login' element={<AdminLogin />} />
        <Route path='/admin/dashboard' element={<AdminDashboard />} />
        <Route path='/admin/projects' element={<AdminProjects />} />
        <Route path='/admin/services' element={<AdminServices />} />
        <Route path='/admin/messages' element={<AdminMessages />} />
        <Route path='/admin/testimonials' element={<AdminTestimonials />} />
        <Route path='/admin/profile' element={<AdminProfile />} />

        {/* Old User Routes (kept for backward compatibility) */}
        <Route path='/home' element={<Home />} />
        <Route path='/register' element={<Register />} />
        <Route path='/login' element={<Login />} />
        <Route path='/userProfile' element={<UserProfilr />} />
        <Route path='/updateProfile/:id' element={<UpdateProfile />} />
      </Routes>
    </div>
  );
}

export default App;
