import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';

const FilesPage = () => {
  const navigate = useNavigate();

  // State Management
  const [files, setFiles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('-created_at'); // -created_at (newest first)
  const [filterType, setFilterType] = useState('all');
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [selectedFiles, setSelectedFiles] = useState([]);
  const [deleteConfirm, setDeleteConfirm] = useState(null);
  const [storage, setStorage] = useState(null);

  // Fetch files on mount and when filters change
  useEffect(() => {
    fetchFiles();
    fetchStorage();
  }, [searchQuery, sortBy, filterType, currentPage]);

  // Fetch all files
  const fetchFiles = async () => {
    setLoading(true);
    setError('');

    try {
      const token = localStorage.getItem('token');
      const params = new URLSearchParams({
        page: currentPage,
        page_size: 10,
        sort: sortBy,
        search: searchQuery,
      });

      if (filterType !== 'all') {
        params.append('filter_type', filterType);
      }

      const response = await fetch(`/api/files/?${params}`, {
        headers: {
          'Authorization': `Bearer ${token}`,
        },
      });

      if (response.ok) {
        const data = await response.json();
        setFiles(data.results || []);
        setTotalPages(Math.ceil(data.count / 10));
      } else {
        setError('Failed to load files');
      }
    } catch (err) {
      console.error('Error:', err);
      setError('Failed to load files. Please try again.');
    } finally {
      setLoading(false);
    }
  };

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

  // Get file icon based on type
  const getFileIcon = (fileType) => {
    const iconMap = {
      pdf: { icon: 'fa-file-pdf', color: 'text-red-500' },
      doc: { icon: 'fa-file-word', color: 'text-blue-600' },
      docx: { icon: 'fa-file-word', color: 'text-blue-600' },
      xls: { icon: 'fa-file-excel', color: 'text-green-600' },
      xlsx: { icon: 'fa-file-excel', color: 'text-green-600' },
      ppt: { icon: 'fa-file-powerpoint', color: 'text-orange-500' },
      pptx: { icon: 'fa-file-powerpoint', color: 'text-orange-500' },
      jpg: { icon: 'fa-image', color: 'text-purple-500' },
      jpeg: { icon: 'fa-image', color: 'text-purple-500' },
      png: { icon: 'fa-image', color: 'text-purple-500' },
      gif: { icon: 'fa-image', color: 'text-purple-500' },
      zip: { icon: 'fa-file-zipper', color: 'text-yellow-600' },
      txt: { icon: 'fa-file-lines', color: 'text-slate-500' },
      default: { icon: 'fa-file', color: 'text-slate-400' },
    };

    return iconMap[fileType?.toLowerCase()] || iconMap.default;
  };

  // Format file size
  const formatFileSize = (bytes) => {
    if (!bytes) return '0 B';
    const k = 1024;
    const sizes = ['B', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return Math.round((bytes / Math.pow(k, i)) * 100) / 100 + ' ' + sizes[i];
  };

  // Format date
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffMs = now - date;
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMs / 3600000);
    const diffDays = Math.floor(diffMs / 86400000);

    if (diffMins < 60) return `${diffMins} mins ago`;
    if (diffHours < 24) return `${diffHours} hours ago`;
    if (diffDays < 7) return `${diffDays} days ago`;

    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: date.getFullYear() !== now.getFullYear() ? 'numeric' : undefined,
    });
  };

  // Toggle file selection
  const toggleFileSelection = (fileId) => {
    setSelectedFiles((prev) =>
      prev.includes(fileId)
        ? prev.filter((id) => id !== fileId)
        : [...prev, fileId]
    );
  };

  // Select all files
  const selectAllFiles = () => {
    if (selectedFiles.length === files.length) {
      setSelectedFiles([]);
    } else {
      setSelectedFiles(files.map((file) => file.id));
    }
  };

  // Download file
  const downloadFile = (fileId, fileName) => {
    const token = localStorage.getItem('token');
    window.location.href = `/api/files/${fileId}/download/?token=${token}`;
  };

  // Delete file with confirmation
  const confirmDelete = (fileId) => {
    setDeleteConfirm(fileId);
  };

  // Cancel delete
  const cancelDelete = () => {
    setDeleteConfirm(null);
  };

  // Delete file
  const deleteFile = async (fileId) => {
    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`/api/files/${fileId}/`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${token}`,
        },
      });

      if (response.ok) {
        setFiles((prev) => prev.filter((file) => file.id !== fileId));
        setDeleteConfirm(null);
      } else {
        setError('Failed to delete file');
      }
    } catch (err) {
      console.error('Error:', err);
      setError('Failed to delete file. Please try again.');
    }
  };

  // Toggle favorite
  const toggleFavorite = async (fileId) => {
    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`/api/files/${fileId}/toggle-favorite/`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`,
        },
      });

      if (response.ok) {
        const data = await response.json();
        setFiles((prev) =>
          prev.map((file) =>
            file.id === fileId ? { ...file, is_favorite: data.is_favorite } : file
          )
        );
      }
    } catch (err) {
      console.error('Error:', err);
    }
  };

  // Navigate to file details
  const goToFileDetails = (fileId) => {
    navigate(`/files/${fileId}`);
  };

  // Clear search
  const clearSearch = () => {
    setSearchQuery('');
    setCurrentPage(1);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      {/* Header */}
      <div className="bg-white border-b border-slate-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8 py-4 sm:py-6">
          <div className="flex items-center justify-between mb-4 sm:mb-6">
            <h1 className="text-2xl sm:text-3xl md:text-4xl font-black text-slate-900">
              📁 All Files
            </h1>
            <Link
              to="/upload"
              className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-4 sm:px-6 py-2 sm:py-3 rounded-lg sm:rounded-xl font-bold text-xs sm:text-sm hover:shadow-lg transition-all duration-200"
            >
              <i className="fas fa-cloud-arrow-up"></i>
              <span>Upload File</span>
            </Link>
          </div>

          {/* Storage Bar */}
          {storage && (
            <div className="mb-4 sm:mb-6">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs sm:text-sm font-semibold text-slate-700">
                  Storage: {formatFileSize(storage.storage_used)} / {formatFileSize(storage.storage_limit)}
                </span>
                <span className="text-xs sm:text-sm font-semibold text-blue-600">
                  {storage.storage_percentage}%
                </span>
              </div>
              <div className="w-full bg-slate-200 rounded-full h-2">
                <div
                  className="bg-gradient-to-r from-blue-500 to-indigo-600 h-2 rounded-full transition-all duration-300"
                  style={{ width: `${storage.storage_percentage}%` }}
                ></div>
              </div>
            </div>
          )}

          {/* Search and Filters */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4">
            {/* Search Box */}
            <div className="relative sm:col-span-2">
              <i className="fas fa-search absolute left-3 sm:left-4 top-1/2 -translate-y-1/2 text-slate-400 text-sm sm:text-base"></i>
              <input
                type="text"
                placeholder="Search files by name..."
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setCurrentPage(1);
                }}
                className="w-full pl-10 sm:pl-12 pr-4 py-2 sm:py-3 bg-slate-100 border-2 border-transparent hover:border-slate-300 focus:border-blue-500 focus:bg-white rounded-lg sm:rounded-xl focus:outline-none focus:ring-4 focus:ring-blue-200 transition-all text-xs sm:text-sm"
              />
              {searchQuery && (
                <button
                  onClick={clearSearch}
                  className="absolute right-3 sm:right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                >
                  <i className="fas fa-times"></i>
                </button>
              )}
            </div>

            {/* Sort Dropdown */}
            <select
              value={sortBy}
              onChange={(e) => {
                setSortBy(e.target.value);
                setCurrentPage(1);
              }}
              className="px-3 sm:px-4 py-2 sm:py-3 bg-slate-100 border-2 border-transparent hover:border-slate-300 focus:border-blue-500 focus:bg-white rounded-lg sm:rounded-xl focus:outline-none focus:ring-4 focus:ring-blue-200 transition-all text-xs sm:text-sm cursor-pointer"
            >
              <option value="-created_at">Newest First</option>
              <option value="created_at">Oldest First</option>
              <option value="filename">Name (A-Z)</option>
              <option value="-filename">Name (Z-A)</option>
              <option value="-file_size">Largest First</option>
              <option value="file_size">Smallest First</option>
            </select>
          </div>

          {/* Filter Buttons */}
          <div className="flex gap-2 mt-3 sm:mt-4 overflow-x-auto pb-2">
            {['all', 'pdf', 'image', 'docx', 'xlsx'].map((type) => (
              <button
                key={type}
                onClick={() => {
                  setFilterType(type);
                  setCurrentPage(1);
                }}
                className={`px-3 sm:px-4 py-1 sm:py-2 rounded-full text-xs sm:text-sm font-semibold whitespace-nowrap transition-all ${
                  filterType === type
                    ? 'bg-blue-600 text-white'
                    : 'bg-slate-200 text-slate-700 hover:bg-slate-300'
                }`}
              >
                {type === 'all' ? '📄 All Files' : type.toUpperCase()}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8 py-6 sm:py-8">
        {/* Error Message */}
        {error && (
          <div className="mb-6 p-4 bg-red-50 border-l-4 border-red-500 rounded-lg">
            <div className="flex items-start gap-3">
              <i className="fas fa-exclamation-circle text-red-500 text-lg flex-shrink-0 mt-0.5"></i>
              <div>
                <p className="text-red-700 font-semibold text-sm">{error}</p>
              </div>
            </div>
          </div>
        )}

        {/* Loading State */}
        {loading ? (
          <div className="flex flex-col items-center justify-center py-12 sm:py-16">
            <div className="w-12 h-12 sm:w-16 sm:h-16 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin mb-4"></div>
            <p className="text-slate-600 font-semibold text-sm sm:text-base">Loading files...</p>
          </div>
        ) : files.length === 0 ? (
          // Empty State
          <div className="flex flex-col items-center justify-center py-12 sm:py-16 bg-white rounded-lg sm:rounded-xl border-2 border-dashed border-slate-300">
            <div className="text-5xl sm:text-6xl mb-4">📭</div>
            <h3 className="text-lg sm:text-xl font-bold text-slate-900 mb-2">No files found</h3>
            <p className="text-slate-600 text-sm sm:text-base text-center mb-6 max-w-sm">
              {searchQuery
                ? 'No files match your search. Try a different query.'
                : 'Start by uploading your first file'}
            </p>
            <Link
              to="/upload"
              className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-6 py-3 rounded-lg font-bold hover:shadow-lg transition-all"
            >
              <i className="fas fa-cloud-arrow-up"></i>
              <span>Upload Your First File</span>
            </Link>
          </div>
        ) : (
          <>
            {/* Files Table */}
            <div className="bg-white rounded-lg sm:rounded-xl shadow-sm border border-slate-200 overflow-hidden">
              {/* Table Header */}
              <div className="hidden sm:grid grid-cols-12 gap-4 px-6 py-4 bg-slate-50 border-b border-slate-200 font-semibold text-slate-700 text-sm">
                <div className="col-span-1 text-center">
                  <input
                    type="checkbox"
                    checked={selectedFiles.length === files.length && files.length > 0}
                    onChange={selectAllFiles}
                    className="w-5 h-5 rounded cursor-pointer"
                  />
                </div>
                <div className="col-span-5">Name</div>
                <div className="col-span-2">Size</div>
                <div className="col-span-2">Date</div>
                <div className="col-span-2 text-right">Actions</div>
              </div>

              {/* Table Rows */}
              <div className="divide-y divide-slate-200">
                {files.map((file) => {
                  const { icon, color } = getFileIcon(file.file_type);
                  const isSelected = selectedFiles.includes(file.id);

                  return (
                    <div
                      key={file.id}
                      className="grid grid-cols-1 sm:grid-cols-12 gap-4 px-4 sm:px-6 py-4 hover:bg-blue-50 transition-colors group"
                    >
                      {/* Checkbox (Mobile: hidden, Desktop: visible) */}
                      <div className="hidden sm:flex col-span-1 items-center justify-center">
                        <input
                          type="checkbox"
                          checked={isSelected}
                          onChange={() => toggleFileSelection(file.id)}
                          className="w-5 h-5 rounded cursor-pointer"
                        />
                      </div>

                      {/* File Info */}
                      <div className="col-span-1 sm:col-span-5">
                        <div className="flex items-start gap-3">
                          <i className={`fas ${icon} ${color} text-lg sm:text-xl flex-shrink-0 mt-0.5`}></i>
                          <div className="flex-1 min-w-0">
                            <button
                              onClick={() => goToFileDetails(file.id)}
                              className="text-blue-600 font-semibold text-sm sm:text-base hover:underline text-left truncate block"
                            >
                              {file.filename}
                            </button>
                            <p className="text-slate-600 text-xs sm:text-sm mt-1">
                              {file.file_type?.toUpperCase()}
                            </p>
                          </div>
                        </div>
                      </div>

                      {/* File Size */}
                      <div className="col-span-1 sm:col-span-2">
                        <p className="text-slate-700 font-semibold text-sm sm:text-base">
                          {formatFileSize(file.file_size)}
                        </p>
                      </div>

                      {/* Date */}
                      <div className="col-span-1 sm:col-span-2">
                        <p className="text-slate-600 text-sm sm:text-base">
                          {formatDate(file.created_at)}
                        </p>
                      </div>

                      {/* Actions */}
                      <div className="col-span-1 sm:col-span-2 flex items-center justify-end gap-1 sm:gap-2">
                        <button
                          onClick={() => toggleFavorite(file.id)}
                          className={`p-2 rounded-lg transition-all ${
                            file.is_favorite
                              ? 'text-yellow-500 bg-yellow-100'
                              : 'text-slate-400 hover:text-yellow-500 hover:bg-yellow-100'
                          }`}
                          title="Add to favorites"
                        >
                          <i className={`fas fa-star ${file.is_favorite ? 'fas' : 'far'}`}></i>
                        </button>
                        <button
                          onClick={() => downloadFile(file.id, file.filename)}
                          className="p-2 text-slate-400 hover:text-blue-600 hover:bg-blue-100 rounded-lg transition-all"
                          title="Download"
                        >
                          <i className="fas fa-download"></i>
                        </button>
                        <div className="relative group/menu">
                          <button className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-lg transition-all">
                            <i className="fas fa-ellipsis-v"></i>
                          </button>
                          {/* Dropdown Menu */}
                          <div className="hidden group/menu:block absolute right-0 top-full mt-1 bg-white rounded-lg shadow-lg border border-slate-200 z-10 min-w-max">
                            <button
                              onClick={() => goToFileDetails(file.id)}
                              className="block w-full text-left px-4 py-2 text-sm text-slate-700 hover:bg-slate-100 border-b border-slate-200"
                            >
                              <i className="fas fa-info-circle mr-2"></i>Details
                            </button>
                            <button
                              onClick={() => confirmDelete(file.id)}
                              className="block w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50"
                            >
                              <i className="fas fa-trash-alt mr-2"></i>Delete
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="mt-6 sm:mt-8 flex items-center justify-center gap-2">
                <button
                  onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
                  disabled={currentPage === 1}
                  className="px-3 sm:px-4 py-2 rounded-lg border border-slate-300 text-slate-700 font-semibold hover:bg-slate-50 disabled:opacity-50 disabled:cursor-not-allowed text-xs sm:text-sm"
                >
                  ← Previous
                </button>

                <div className="flex gap-1">
                  {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                    const pageNum = i + 1;
                    return (
                      <button
                        key={pageNum}
                        onClick={() => setCurrentPage(pageNum)}
                        className={`px-3 sm:px-4 py-2 rounded-lg font-semibold text-xs sm:text-sm transition-all ${
                          currentPage === pageNum
                            ? 'bg-blue-600 text-white'
                            : 'border border-slate-300 text-slate-700 hover:bg-slate-50'
                        }`}
                      >
                        {pageNum}
                      </button>
                    );
                  })}
                </div>

                <button
                  onClick={() => setCurrentPage((prev) => Math.min(prev + 1, totalPages))}
                  disabled={currentPage === totalPages}
                  className="px-3 sm:px-4 py-2 rounded-lg border border-slate-300 text-slate-700 font-semibold hover:bg-slate-50 disabled:opacity-50 disabled:cursor-not-allowed text-xs sm:text-sm"
                >
                  Next →
                </button>
              </div>
            )}
          </>
        )}
      </div>

      {/* Delete Confirmation Modal */}
      {deleteConfirm && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg shadow-xl max-w-sm w-full p-6 animate-fadeIn">
            <h3 className="text-lg font-bold text-slate-900 mb-2">Delete File?</h3>
            <p className="text-slate-600 text-sm mb-6">
              This action cannot be undone. The file will be permanently deleted.
            </p>
            <div className="flex gap-3">
              <button
                onClick={cancelDelete}
                className="flex-1 px-4 py-2 border border-slate-300 text-slate-700 rounded-lg font-semibold hover:bg-slate-50 transition-all text-sm"
              >
                Cancel
              </button>
              <button
                onClick={() => deleteFile(deleteConfirm)}
                className="flex-1 px-4 py-2 bg-red-600 text-white rounded-lg font-semibold hover:bg-red-700 transition-all text-sm"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}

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

export default FilesPage;