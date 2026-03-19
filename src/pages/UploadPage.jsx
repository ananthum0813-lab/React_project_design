import React, { useState, useRef, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';

const UploadPage = () => {
  const navigate = useNavigate();
  const fileInputRef = useRef(null);

  // State Management
  const [files, setFiles] = useState([]);
  const [uploading, setUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState({});
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);
  const [storage, setStorage] = useState(null);
  const [dragActive, setDragActive] = useState(false);
  const [uploadedFiles, setUploadedFiles] = useState([]);

  // Fetch storage info
  useEffect(() => {
    fetchStorage();
  }, []);

  // Fetch storage info
  const fetchStorage = async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await fetch('/api/user/storage/', {
        headers: {
          'Authorization': `Bearer ${token}`,
        },
      });

      if (response.ok) {
        const data = await response.json();
        setStorage(data);
      }
    } catch (err) {
      console.error('Error fetching storage:', err);
    }
  };

  // Format file size
  const formatFileSize = (bytes) => {
    if (!bytes) return '0 B';
    const k = 1024;
    const sizes = ['B', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return Math.round((bytes / Math.pow(k, i)) * 100) / 100 + ' ' + sizes[i];
  };

  // Get file icon
  const getFileIcon = (file) => {
    const type = file.type || '';
    const name = file.name || '';
    const ext = name.split('.').pop()?.toLowerCase();

    if (type.includes('image')) return { icon: 'fa-image', color: 'text-purple-500' };
    if (type.includes('pdf')) return { icon: 'fa-file-pdf', color: 'text-red-500' };
    if (type.includes('word') || ext === 'docx') return { icon: 'fa-file-word', color: 'text-blue-600' };
    if (type.includes('sheet') || ext === 'xlsx') return { icon: 'fa-file-excel', color: 'text-green-600' };
    if (type.includes('presentation') || ext === 'pptx') return { icon: 'fa-file-powerpoint', color: 'text-orange-500' };
    if (type.includes('video')) return { icon: 'fa-video', color: 'text-red-600' };
    if (type.includes('audio')) return { icon: 'fa-music', color: 'text-pink-500' };
    if (type === 'application/zip' || ext === 'zip') return { icon: 'fa-file-zipper', color: 'text-yellow-600' };
    return { icon: 'fa-file', color: 'text-slate-400' };
  };

  // Handle file selection
  const handleFileSelect = (selectedFiles) => {
    setError('');
    const fileArray = Array.from(selectedFiles);
    
    // Check if files already exist
    const newFiles = fileArray.filter(file => {
      const exists = files.some(f => f.name === file.name && f.size === file.size);
      return !exists;
    });

    // Check storage space
    const totalSize = files.reduce((sum, f) => sum + f.size, 0) + 
                     newFiles.reduce((sum, f) => sum + f.size, 0);

    if (storage && totalSize > storage.storage_available) {
      setError('Not enough storage space. Please delete some files first.');
      return;
    }

    setFiles(prev => [...prev, ...newFiles]);
  };

  // Handle drag events
  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  };

  // Handle drop
  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFileSelect(e.dataTransfer.files);
    }
  };

  // Remove file from list
  const removeFile = (index) => {
    setFiles(prev => prev.filter((_, i) => i !== index));
  };

  // Upload files
  const uploadFiles = async () => {
    if (files.length === 0) {
      setError('Please select files to upload');
      return;
    }

    setUploading(true);
    setError('');
    setUploadedFiles([]);

    try {
      const token = localStorage.getItem('token');
      let successCount = 0;
      let failureCount = 0;

      for (let i = 0; i < files.length; i++) {
        const file = files[i];
        const formData = new FormData();
        formData.append('file', file);

        try {
          const response = await fetch('/api/files/upload/', {
            method: 'POST',
            headers: {
              'Authorization': `Bearer ${token}`,
            },
            body: formData,
          });

          if (response.ok) {
            const data = await response.json();
            setUploadedFiles(prev => [...prev, data]);
            successCount++;
          } else {
            failureCount++;
          }

          // Update progress
          setUploadProgress(prev => ({
            ...prev,
            [i]: ((i + 1) / files.length) * 100,
          }));
        } catch (err) {
          console.error('Error uploading file:', err);
          failureCount++;
          setUploadProgress(prev => ({
            ...prev,
            [i]: ((i + 1) / files.length) * 100,
          }));
        }
      }

      if (successCount > 0) {
        setSuccess(true);
        setFiles([]);
        fetchStorage();
      }

      if (failureCount > 0) {
        setError(`${failureCount} file(s) failed to upload`);
      }
    } catch (err) {
      console.error('Error:', err);
      setError('Failed to upload files. Please try again.');
    } finally {
      setUploading(false);
    }
  };

  // Reset form
  const resetForm = () => {
    setFiles([]);
    setSuccess(false);
    setUploadProgress({});
    setUploadedFiles([]);
    setError('');
  };

  // Redirect to files page
  const goToFiles = () => {
    navigate('/files');
  };

  // Success state
  if (success) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
        {/* Header */}
        <div className="bg-white border-b border-slate-200 sticky top-0 z-50">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 md:px-8 py-4 sm:py-6">
            <div className="flex items-center justify-between">
              <h1 className="text-2xl sm:text-3xl font-black text-slate-900">
                📤 Upload Files
              </h1>
              <Link
                to="/files"
                className="text-blue-600 font-bold hover:text-blue-700 text-sm sm:text-base"
              >
                Back to Files
              </Link>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="max-w-4xl mx-auto px-4 sm:px-6 md:px-8 py-6 sm:py-8">
          {/* Success Message */}
          <div className="bg-white rounded-lg sm:rounded-xl shadow-sm border border-slate-200 p-6 sm:p-8 text-center">
            <div className="flex justify-center mb-4 sm:mb-6">
              <div className="w-16 h-16 sm:w-20 sm:h-20 bg-green-100 rounded-full flex items-center justify-center animate-pulse">
                <i className="fas fa-check text-3xl sm:text-4xl text-green-600"></i>
              </div>
            </div>

            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 mb-2 sm:mb-3">
              Upload Successful! 🎉
            </h2>

            <p className="text-slate-600 text-sm sm:text-base mb-2">
              {uploadedFiles.length} file{uploadedFiles.length !== 1 ? 's' : ''} uploaded successfully
            </p>

            {/* Uploaded Files List */}
            <div className="mt-6 sm:mt-8 text-left">
              <h3 className="text-lg font-bold text-slate-900 mb-4">Uploaded Files:</h3>
              <div className="space-y-2 max-h-96 overflow-y-auto">
                {uploadedFiles.map((file, index) => (
                  <div
                    key={index}
                    className="flex items-center gap-3 p-3 bg-green-50 border border-green-200 rounded-lg"
                  >
                    <i className="fas fa-check-circle text-green-600 text-lg flex-shrink-0"></i>
                    <div className="flex-1 min-w-0">
                      <p className="text-slate-900 font-semibold text-sm truncate">
                        {file.filename}
                      </p>
                      <p className="text-slate-600 text-xs">
                        {formatFileSize(file.file_size)}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Action Buttons */}
            <div className="mt-8 sm:mt-10 flex gap-3 justify-center">
              <button
                onClick={resetForm}
                className="inline-flex items-center gap-2 bg-blue-600 text-white px-6 py-3 rounded-lg font-bold hover:bg-blue-700 transition-all"
              >
                <i className="fas fa-cloud-arrow-up"></i>
                <span>Upload More Files</span>
              </button>
              <button
                onClick={goToFiles}
                className="inline-flex items-center gap-2 border-2 border-blue-600 text-blue-600 px-6 py-3 rounded-lg font-bold hover:bg-blue-50 transition-all"
              >
                <i className="fas fa-folder"></i>
                <span>Go to Files</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Main upload form
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      {/* Header */}
      <div className="bg-white border-b border-slate-200 sticky top-0 z-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 md:px-8 py-4 sm:py-6">
          <div className="flex items-center justify-between">
            <h1 className="text-2xl sm:text-3xl font-black text-slate-900">
              📤 Upload Files
            </h1>
            <Link
              to="/files"
              className="text-blue-600 font-bold hover:text-blue-700 text-sm sm:text-base"
            >
              Back to Files
            </Link>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 md:px-8 py-6 sm:py-8">
        {/* Storage Info */}
        {storage && (
          <div className="bg-white rounded-lg sm:rounded-xl shadow-sm border border-slate-200 p-4 sm:p-6 mb-6 sm:mb-8">
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-bold text-slate-900">Storage Usage</h3>
              <span className="text-sm font-semibold text-blue-600">
                {storage.storage_percentage}%
              </span>
            </div>
            <div className="w-full bg-slate-200 rounded-full h-3">
              <div
                className="bg-gradient-to-r from-blue-500 to-indigo-600 h-3 rounded-full transition-all duration-300"
                style={{ width: `${storage.storage_percentage}%` }}
              ></div>
            </div>
            <p className="text-xs sm:text-sm text-slate-600 mt-3">
              {formatFileSize(storage.storage_used)} of {formatFileSize(storage.storage_limit)} used
            </p>
            {storage.storage_percentage > 80 && (
              <p className="text-xs sm:text-sm text-orange-600 mt-2 font-semibold">
                ⚠️ Storage almost full
              </p>
            )}
          </div>
        )}

        {/* Error Message */}
        {error && (
          <div className="mb-6 p-4 bg-red-50 border-l-4 border-red-500 rounded-lg">
            <div className="flex items-start gap-3">
              <i className="fas fa-exclamation-circle text-red-500 text-lg flex-shrink-0 mt-0.5"></i>
              <p className="text-red-700 text-sm font-medium">{error}</p>
            </div>
          </div>
        )}

        {/* Upload Area */}
        <div className="bg-white rounded-lg sm:rounded-xl shadow-sm border-2 border-dashed border-slate-300 p-6 sm:p-8 transition-all mb-6 sm:mb-8"
          onDragEnter={handleDrag}
          onDragLeave={handleDrag}
          onDragOver={handleDrag}
          onDrop={handleDrop}
          style={dragActive ? {
            borderColor: '#3b82f6',
            backgroundColor: '#eff6ff',
          } : {}}
        >
          <input
            ref={fileInputRef}
            type="file"
            multiple
            onChange={(e) => handleFileSelect(e.target.files)}
            className="hidden"
          />

          <div className="text-center">
            {/* Icon */}
            <div className="flex justify-center mb-4 sm:mb-6">
              <div className="text-5xl sm:text-6xl md:text-7xl">
                {dragActive ? '📁' : '☁️'}
              </div>
            </div>

            {/* Text */}
            <h3 className="text-lg sm:text-xl font-bold text-slate-900 mb-2">
              {dragActive ? 'Drop files here' : 'Drag & drop files here'}
            </h3>

            <p className="text-slate-600 text-sm sm:text-base mb-6">
              or
            </p>

            {/* Browse Button */}
            <button
              onClick={() => fileInputRef.current?.click()}
              className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-6 sm:px-8 py-3 sm:py-4 rounded-lg sm:rounded-xl font-bold text-sm sm:text-base hover:shadow-lg transition-all"
            >
              <i className="fas fa-folder-open"></i>
              <span>Browse Files</span>
            </button>

            {/* Help Text */}
            <p className="text-xs sm:text-sm text-slate-500 mt-4 sm:mt-6">
              Maximum file size: 5GB | Supported formats: All
            </p>
          </div>
        </div>

        {/* Selected Files */}
        {files.length > 0 && (
          <div className="bg-white rounded-lg sm:rounded-xl shadow-sm border border-slate-200 p-6 sm:p-8">
            {/* Header */}
            <div className="flex items-center justify-between mb-4 sm:mb-6">
              <h3 className="text-lg font-bold text-slate-900">
                Selected Files ({files.length})
              </h3>
              <span className="text-sm text-slate-600">
                {formatFileSize(files.reduce((sum, f) => sum + f.size, 0))}
              </span>
            </div>

            {/* Files List */}
            <div className="space-y-2 max-h-96 overflow-y-auto mb-6 sm:mb-8">
              {files.map((file, index) => {
                const { icon, color } = getFileIcon(file);
                const progress = uploadProgress[index] || 0;

                return (
                  <div
                    key={index}
                    className="flex items-center gap-3 sm:gap-4 p-3 sm:p-4 bg-slate-50 border border-slate-200 rounded-lg hover:bg-slate-100 transition-colors"
                  >
                    {/* Icon */}
                    <i className={`fas ${icon} ${color} text-lg sm:text-xl flex-shrink-0`}></i>

                    {/* File Info */}
                    <div className="flex-1 min-w-0">
                      <p className="text-slate-900 font-semibold text-sm truncate">
                        {file.name}
                      </p>
                      <p className="text-slate-600 text-xs">
                        {formatFileSize(file.size)}
                      </p>
                    </div>

                    {/* Progress Bar */}
                    {uploading && progress > 0 && (
                      <div className="hidden sm:block w-24 h-2 bg-slate-200 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-gradient-to-r from-blue-500 to-indigo-600 transition-all duration-300"
                          style={{ width: `${progress}%` }}
                        ></div>
                      </div>
                    )}

                    {/* Remove Button */}
                    <button
                      onClick={() => removeFile(index)}
                      disabled={uploading}
                      className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-100 rounded-lg transition-all disabled:cursor-not-allowed disabled:opacity-50 flex-shrink-0"
                      title="Remove file"
                    >
                      <i className="fas fa-trash-alt"></i>
                    </button>
                  </div>
                );
              })}
            </div>

            {/* Action Buttons */}
            <div className="flex gap-3">
              <button
                onClick={uploadFiles}
                disabled={uploading || files.length === 0}
                className="flex-1 inline-flex items-center justify-center gap-2 bg-gradient-to-r from-green-600 to-emerald-600 text-white px-6 py-3 rounded-lg font-bold hover:shadow-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {uploading ? (
                  <>
                    <i className="fas fa-spinner text-lg animate-spin"></i>
                    <span>Uploading...</span>
                  </>
                ) : (
                  <>
                    <i className="fas fa-cloud-arrow-up"></i>
                    <span>Upload Files</span>
                  </>
                )}
              </button>

              <button
                onClick={() => setFiles([])}
                disabled={uploading}
                className="inline-flex items-center gap-2 border-2 border-slate-300 text-slate-700 px-6 py-3 rounded-lg font-bold hover:bg-slate-50 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <i className="fas fa-times"></i>
                <span className="hidden sm:inline">Clear</span>
              </button>
            </div>
          </div>
        )}

        {/* Empty Files Message */}
        {files.length === 0 && !uploading && (
          <div className="text-center py-8 sm:py-12">
            <p className="text-slate-600 text-sm sm:text-base">
              No files selected yet. Start by dragging files here or clicking the browse button above.
            </p>
          </div>
        )}
      </div>

      {/* CSS Animations */}
      <style>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fadeIn {
          animation: fadeIn 0.3s ease-out;
        }
      `}</style>
    </div>
  );
};

export default UploadPage;