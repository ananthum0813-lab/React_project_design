import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';

const FileDetailsPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  // State Management
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [comments, setComments] = useState([]);
  const [newComment, setNewComment] = useState('');
  const [commentLoading, setCommentLoading] = useState(false);
  const [shares, setShares] = useState([]);
  const [showShareModal, setShowShareModal] = useState(false);
  const [shareEmail, setShareEmail] = useState('');
  const [sharePermission, setSharePermission] = useState('view');
  const [activeTab, setActiveTab] = useState('info'); // info, comments, shares
  const [deleteConfirm, setDeleteConfirm] = useState(false);

  // Fetch file details
  useEffect(() => {
    fetchFileDetails();
  }, [id]);

  // Fetch file details
  const fetchFileDetails = async () => {
    setLoading(true);
    setError('');

    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`/api/files/${id}/`, {
        headers: {
          'Authorization': `Bearer ${token}`,
        },
      });

      if (response.ok) {
        const data = await response.json();
        setFile(data);
        fetchComments();
        fetchShares();
      } else {
        setError('File not found');
        setTimeout(() => navigate('/files'), 2000);
      }
    } catch (err) {
      console.error('Error:', err);
      setError('Failed to load file details');
    } finally {
      setLoading(false);
    }
  };

  // Fetch comments
  const fetchComments = async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`/api/files/${id}/comments/`, {
        headers: {
          'Authorization': `Bearer ${token}`,
        },
      });

      if (response.ok) {
        const data = await response.json();
        setComments(Array.isArray(data) ? data : data.results || []);
      }
    } catch (err) {
      console.error('Error fetching comments:', err);
    }
  };

  // Fetch shares
  const fetchShares = async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`/api/shares/?file_id=${id}`, {
        headers: {
          'Authorization': `Bearer ${token}`,
        },
      });

      if (response.ok) {
        const data = await response.json();
        setShares(Array.isArray(data) ? data : data.results || []);
      }
    } catch (err) {
      console.error('Error fetching shares:', err);
    }
  };

  // Add comment
  const addComment = async () => {
    if (!newComment.trim()) {
      return;
    }

    setCommentLoading(true);

    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`/api/files/${id}/comments/`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ text: newComment }),
      });

      if (response.ok) {
        const data = await response.json();
        setComments([data, ...comments]);
        setNewComment('');
      }
    } catch (err) {
      console.error('Error adding comment:', err);
    } finally {
      setCommentLoading(false);
    }
  };

  // Delete comment
  const deleteComment = async (commentId) => {
    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`/api/comments/${commentId}/`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${token}`,
        },
      });

      if (response.ok) {
        setComments(comments.filter(c => c.id !== commentId));
      }
    } catch (err) {
      console.error('Error deleting comment:', err);
    }
  };

  // Share file
  const shareFile = async () => {
    if (!shareEmail.trim()) {
      return;
    }

    try {
      const token = localStorage.getItem('token');
      const response = await fetch('/api/shares/create/', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          file_id: id,
          shared_with_email: shareEmail,
          permission: sharePermission,
        }),
      });

      if (response.ok) {
        const data = await response.json();
        setShares([...shares, data]);
        setShareEmail('');
        setSharePermission('view');
        setShowShareModal(false);
      }
    } catch (err) {
      console.error('Error sharing file:', err);
    }
  };

  // Revoke share
  const revokeShare = async (shareId) => {
    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`/api/shares/${shareId}/`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${token}`,
        },
      });

      if (response.ok) {
        setShares(shares.filter(s => s.id !== shareId));
      }
    } catch (err) {
      console.error('Error revoking share:', err);
    }
  };

  // Download file
  const downloadFile = () => {
    const token = localStorage.getItem('token');
    window.location.href = `/api/files/${id}/download/?token=${token}`;
  };

  // Delete file
  const deleteFile = async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`/api/files/${id}/`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${token}`,
        },
      });

      if (response.ok) {
        navigate('/files');
      }
    } catch (err) {
      console.error('Error deleting file:', err);
    }
  };

  // Toggle favorite
  const toggleFavorite = async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`/api/files/${id}/toggle-favorite/`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`,
        },
      });

      if (response.ok) {
        const data = await response.json();
        setFile({ ...file, is_favorite: data.is_favorite });
      }
    } catch (err) {
      console.error('Error toggling favorite:', err);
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

  // Format date
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  // Loading state
  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center py-12 sm:py-16">
        <div className="w-12 h-12 sm:w-16 sm:h-16 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin mb-4"></div>
        <p className="text-slate-600 font-semibold text-sm sm:text-base">Loading file details...</p>
      </div>
    );
  }

  // Error state
  if (error) {
    return (
      <div className="flex flex-col items-center justify-center py-12 sm:py-16">
        <i className="fas fa-exclamation-circle text-red-500 text-4xl sm:text-5xl mb-4"></i>
        <p className="text-red-600 font-bold text-lg sm:text-xl mb-2">{error}</p>
        <p className="text-slate-600 text-sm">Redirecting to files...</p>
      </div>
    );
  }

  // No file state
  if (!file) {
    return (
      <div className="flex flex-col items-center justify-center py-12 sm:py-16">
        <i className="fas fa-file-slash text-slate-400 text-4xl sm:text-5xl mb-4"></i>
        <p className="text-slate-600 font-bold text-lg">File not found</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      {/* Header */}
      <div className="bg-white border-b border-slate-200 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8 py-4 sm:py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Link
                to="/files"
                className="p-2 hover:bg-slate-100 rounded-lg transition-colors"
              >
                <i className="fas fa-arrow-left text-slate-600"></i>
              </Link>
              <div>
                <h1 className="text-2xl sm:text-3xl font-black text-slate-900">
                  {file.filename}
                </h1>
                <p className="text-xs sm:text-sm text-slate-600 mt-1">
                  {formatFileSize(file.file_size)} • {formatDate(file.created_at)}
                </p>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex items-center gap-2">
              <button
                onClick={toggleFavorite}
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
                onClick={downloadFile}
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
                    onClick={() => setShowShareModal(true)}
                    className="block w-full text-left px-4 py-2 text-sm text-slate-700 hover:bg-slate-100 border-b border-slate-200"
                  >
                    <i className="fas fa-share-nodes mr-2"></i>Share
                  </button>
                  <button
                    onClick={() => setDeleteConfirm(true)}
                    className="block w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50"
                  >
                    <i className="fas fa-trash-alt mr-2"></i>Delete
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8 py-6 sm:py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-8">
          {/* Left Column - File Preview & Info */}
          <div className="lg:col-span-2 space-y-6">
            {/* File Preview */}
            <div className="bg-white rounded-lg sm:rounded-xl shadow-sm border border-slate-200 p-6 sm:p-8">
              <div className="flex items-center justify-center h-64 sm:h-80 bg-gradient-to-br from-slate-100 to-slate-200 rounded-lg">
                {file.file_type?.includes('image') ? (
                  <img
                    src={`/api/files/${id}/preview/`}
                    alt={file.filename}
                    className="max-h-full max-w-full object-contain"
                  />
                ) : (
                  <div className="text-center">
                    <i className={`fas fa-file text-6xl text-slate-400 mb-4`}></i>
                    <p className="text-slate-600 font-semibold">
                      {file.file_type?.toUpperCase()}
                    </p>
                  </div>
                )}
              </div>
            </div>

            {/* Tabs */}
            <div className="bg-white rounded-lg sm:rounded-xl shadow-sm border border-slate-200">
              <div className="flex border-b border-slate-200">
                <button
                  onClick={() => setActiveTab('info')}
                  className={`flex-1 px-4 sm:px-6 py-3 sm:py-4 font-bold text-sm sm:text-base transition-colors ${
                    activeTab === 'info'
                      ? 'text-blue-600 border-b-2 border-blue-600'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  ℹ️ Info
                </button>
                <button
                  onClick={() => setActiveTab('comments')}
                  className={`flex-1 px-4 sm:px-6 py-3 sm:py-4 font-bold text-sm sm:text-base transition-colors ${
                    activeTab === 'comments'
                      ? 'text-blue-600 border-b-2 border-blue-600'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  💬 Comments ({comments.length})
                </button>
                <button
                  onClick={() => setActiveTab('shares')}
                  className={`flex-1 px-4 sm:px-6 py-3 sm:py-4 font-bold text-sm sm:text-base transition-colors ${
                    activeTab === 'shares'
                      ? 'text-blue-600 border-b-2 border-blue-600'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  👥 Shares ({shares.length})
                </button>
              </div>

              {/* Tab Content */}
              <div className="p-6 sm:p-8">
                {/* Info Tab */}
                {activeTab === 'info' && (
                  <div className="space-y-4">
                    <div className="flex justify-between items-center py-3 border-b border-slate-200">
                      <span className="text-slate-600 font-semibold">File Size</span>
                      <span className="text-slate-900 font-bold">{formatFileSize(file.file_size)}</span>
                    </div>
                    <div className="flex justify-between items-center py-3 border-b border-slate-200">
                      <span className="text-slate-600 font-semibold">File Type</span>
                      <span className="text-slate-900 font-bold">{file.file_type?.toUpperCase()}</span>
                    </div>
                    <div className="flex justify-between items-center py-3 border-b border-slate-200">
                      <span className="text-slate-600 font-semibold">Created</span>
                      <span className="text-slate-900 font-bold">{formatDate(file.created_at)}</span>
                    </div>
                    <div className="flex justify-between items-center py-3 border-b border-slate-200">
                      <span className="text-slate-600 font-semibold">Last Modified</span>
                      <span className="text-slate-900 font-bold">{formatDate(file.updated_at || file.created_at)}</span>
                    </div>
                    <div className="flex justify-between items-center py-3">
                      <span className="text-slate-600 font-semibold">Downloads</span>
                      <span className="text-slate-900 font-bold">{file.download_count || 0}</span>
                    </div>
                  </div>
                )}

                {/* Comments Tab */}
                {activeTab === 'comments' && (
                  <div className="space-y-4">
                    {/* Add Comment */}
                    <div className="space-y-2 mb-6 pb-6 border-b border-slate-200">
                      <label className="block text-sm font-bold text-slate-700">Add Comment</label>
                      <textarea
                        value={newComment}
                        onChange={(e) => setNewComment(e.target.value)}
                        placeholder="Write your comment..."
                        className="w-full px-4 py-3 bg-slate-50 border-2 border-slate-200 hover:border-slate-300 focus:border-blue-500 focus:bg-white rounded-lg focus:outline-none focus:ring-4 focus:ring-blue-200 transition-all text-sm resize-none"
                        rows="3"
                      />
                      <button
                        onClick={addComment}
                        disabled={commentLoading || !newComment.trim()}
                        className="px-4 py-2 bg-blue-600 text-white rounded-lg font-bold text-sm hover:bg-blue-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        {commentLoading ? 'Posting...' : 'Post Comment'}
                      </button>
                    </div>

                    {/* Comments List */}
                    {comments.length > 0 ? (
                      <div className="space-y-3">
                        {comments.map((comment) => (
                          <div key={comment.id} className="p-4 bg-slate-50 rounded-lg">
                            <div className="flex justify-between items-start mb-2">
                              <p className="font-bold text-slate-900 text-sm">
                                {comment.user_name || 'User'}
                              </p>
                              <button
                                onClick={() => deleteComment(comment.id)}
                                className="text-red-600 hover:text-red-700 text-xs"
                              >
                                <i className="fas fa-trash-alt"></i>
                              </button>
                            </div>
                            <p className="text-slate-600 text-sm mb-2">{comment.text}</p>
                            <p className="text-xs text-slate-500">
                              {formatDate(comment.created_at)}
                            </p>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <p className="text-center text-slate-600 py-8">No comments yet. Be the first to comment!</p>
                    )}
                  </div>
                )}

                {/* Shares Tab */}
                {activeTab === 'shares' && (
                  <div className="space-y-3">
                    {shares.length > 0 ? (
                      shares.map((share) => (
                        <div key={share.id} className="flex items-center justify-between p-4 bg-slate-50 rounded-lg">
                          <div>
                            <p className="font-bold text-slate-900 text-sm">{share.shared_with_name}</p>
                            <p className="text-xs text-slate-600">{share.shared_with_email}</p>
                            <p className="text-xs text-slate-500 mt-1">
                              Permission: <span className="font-bold capitalize">{share.permission}</span>
                            </p>
                          </div>
                          <button
                            onClick={() => revokeShare(share.id)}
                            className="p-2 text-red-600 hover:bg-red-100 rounded-lg transition-all"
                            title="Revoke access"
                          >
                            <i className="fas fa-trash-alt"></i>
                          </button>
                        </div>
                      ))
                    ) : (
                      <p className="text-center text-slate-600 py-8">File not shared with anyone yet.</p>
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Right Column - Quick Actions */}
          <div className="space-y-6">
            {/* Quick Actions Card */}
            <div className="bg-white rounded-lg sm:rounded-xl shadow-sm border border-slate-200 p-6">
              <h3 className="font-bold text-slate-900 mb-4">Quick Actions</h3>
              <div className="space-y-2">
                <button
                  onClick={downloadFile}
                  className="w-full flex items-center gap-3 px-4 py-3 bg-blue-600 text-white rounded-lg font-bold text-sm hover:bg-blue-700 transition-all"
                >
                  <i className="fas fa-download"></i>
                  <span>Download</span>
                </button>
                <button
                  onClick={() => setShowShareModal(true)}
                  className="w-full flex items-center gap-3 px-4 py-3 border-2 border-blue-600 text-blue-600 rounded-lg font-bold text-sm hover:bg-blue-50 transition-all"
                >
                  <i className="fas fa-share-nodes"></i>
                  <span>Share</span>
                </button>
                <button
                  onClick={toggleFavorite}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg font-bold text-sm transition-all ${
                    file.is_favorite
                      ? 'bg-yellow-100 text-yellow-700 hover:bg-yellow-200'
                      : 'border-2 border-yellow-600 text-yellow-600 hover:bg-yellow-50'
                  }`}
                >
                  <i className={`fas fa-star ${file.is_favorite ? 'fas' : 'far'}`}></i>
                  <span>{file.is_favorite ? 'Remove' : 'Add'} Favorite</span>
                </button>
              </div>
            </div>

            {/* File Details Card */}
            <div className="bg-white rounded-lg sm:rounded-xl shadow-sm border border-slate-200 p-6">
              <h3 className="font-bold text-slate-900 mb-4">Details</h3>
              <div className="space-y-3 text-sm">
                <div>
                  <p className="text-slate-600 mb-1">Size</p>
                  <p className="font-bold text-slate-900">{formatFileSize(file.file_size)}</p>
                </div>
                <div>
                  <p className="text-slate-600 mb-1">Type</p>
                  <p className="font-bold text-slate-900">{file.file_type?.toUpperCase()}</p>
                </div>
                <div>
                  <p className="text-slate-600 mb-1">Created</p>
                  <p className="font-bold text-slate-900">{formatDate(file.created_at)}</p>
                </div>
                <div>
                  <p className="text-slate-600 mb-1">Downloads</p>
                  <p className="font-bold text-slate-900">{file.download_count || 0}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Share Modal */}
      {showShareModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg shadow-xl max-w-sm w-full p-6 animate-fadeIn">
            <h3 className="text-lg font-bold text-slate-900 mb-4">Share File</h3>

            <div className="space-y-4">
              {/* Email Input */}
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2">Email Address</label>
                <input
                  type="email"
                  value={shareEmail}
                  onChange={(e) => setShareEmail(e.target.value)}
                  placeholder="user@example.com"
                  className="w-full px-4 py-2 border-2 border-slate-200 hover:border-slate-300 focus:border-blue-500 focus:bg-white rounded-lg focus:outline-none focus:ring-4 focus:ring-blue-200 transition-all text-sm"
                />
              </div>

              {/* Permission Select */}
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2">Permission</label>
                <select
                  value={sharePermission}
                  onChange={(e) => setSharePermission(e.target.value)}
                  className="w-full px-4 py-2 border-2 border-slate-200 hover:border-slate-300 focus:border-blue-500 focus:bg-white rounded-lg focus:outline-none focus:ring-4 focus:ring-blue-200 transition-all text-sm cursor-pointer"
                >
                  <option value="view">View Only</option>
                  <option value="edit">Can Edit</option>
                  <option value="admin">Admin</option>
                </select>
              </div>

              {/* Buttons */}
              <div className="flex gap-3">
                <button
                  onClick={() => setShowShareModal(false)}
                  className="flex-1 px-4 py-2 border border-slate-300 text-slate-700 rounded-lg font-bold text-sm hover:bg-slate-50 transition-all"
                >
                  Cancel
                </button>
                <button
                  onClick={shareFile}
                  className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg font-bold text-sm hover:bg-blue-700 transition-all"
                >
                  Share
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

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
                onClick={() => setDeleteConfirm(false)}
                className="flex-1 px-4 py-2 border border-slate-300 text-slate-700 rounded-lg font-bold text-sm hover:bg-slate-50 transition-all"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  deleteFile();
                  setDeleteConfirm(false);
                }}
                className="flex-1 px-4 py-2 bg-red-600 text-white rounded-lg font-bold text-sm hover:bg-red-700 transition-all"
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

export default FileDetailsPage;