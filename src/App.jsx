import React from "react";
import { Routes, Route } from "react-router-dom";

import Layout from './layouts/MainLayout';
import Dashboard from './pages/Dashboard';
import Register from "./pages/Register";
import Login from "./pages/Login";
import ForgotPassword from "./pages/ForgotPassword";
import FilesPage from "./pages/Files";
import UploadPage from "./pages/UploadPage";
import FileDetailsPage from "./pages/FileDetails";
import ProfilePage from "./pages/ProfilePage";
import SharesPage from "./pages/SharesPage";
function App() {
  return (
    <Routes>
         <Route path="/register" element={<Register />} />
         <Route path="/login" element={<Login />} />
         <Route path="/forgot-password" element={<ForgotPassword />} />
         {/* <Route path="/files" element={<FilesPage />} />
         <Route path="/upload-page" element={<UploadPage />} /> */}
      <Route element={<Layout />}>
      <Route path="/" element={<Dashboard />} />
         <Route path="/files" element={<FilesPage />} />
         <Route path="/upload-page" element={<UploadPage />} />
         <Route path="/file-details" element={<FileDetailsPage />} />
         <Route path="/profile-page" element={<ProfilePage />} />
         <Route path="shares-page" element={<SharesPage />} />

       
      </Route>
    </Routes>
  );
}

export default App;