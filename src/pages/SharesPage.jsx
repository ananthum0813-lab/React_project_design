import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const SharesPage = () => {
  const navigate = useNavigate();

  // State Management
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [activeTab, setActiveTab] = useState('shared-by-me'); // shared-by-me, shared-with-me, public-links
  const [currentPage, setCurrentPage] = useState(1);

  // Shares Data
  const [myShares, setMyShares] = useState([]);
  const [sharedWithMe, setSharedWithMe] = useState([]);
  const [publicLinks, setPublicLinks] = useState([]);
  const [totalPages, setTotalPages] = useState(1);

  // Modal States
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [showRevokeConfirm, setShowRevokeConfirm] = useState(null);
  const [showDeleteLinkConfirm, setShowDeleteLinkConfirm] = useState(null);

  // Create Public Link Form
  const [createLinkForm, setCreateLinkForm] = useState({
    file_id: '',
    expiry_days: '7',
    password: '',
    download_limit: '',
  });

  // Fetch shares data
  useEffect(() => {
    fetchShares();
  }, [activeTab, currentPage]);

  // Fetch shares
  const fetchShares = async () => {
    setLoading(true);
    setError('');

    try {
      const token = localStorage.getItem('token');

      if (activeTab === 'shared-by-me') {
        const response = await fetch(`/api/shares/my-shares/?page=${currentPage}&page_size=10`, {
          headers: { 'Authorization': `Bearer ${token}` },
        });

        if (response.ok) {
          const data = await response.json();
          setMyShares(Array.isArray(data) ? data : data.results || []);
          setTotalPages(data.count ? Math.ceil(data.count / 10) : 1);
        }
      } else if (activeTab === 'shared-with-me') {
        const response = await fetch(`/api/shares/shared-with-me/?page=${currentPage}&page_size=10`, {
          headers: { 'Authorization': `Bearer ${token}` },
        });

        if (response.ok) {
          const data = await response.json();
          setSharedWithMe(Array.isArray(data) ? data : data.results || []);
          setTotalPages(data.count ? Math.ceil(data.count / 10) : 1);
        }
      } else if (activeTab === 'public-links') {
        const response = await fetch(`/api/shares/?is_public=true&page=${currentPage}&page_size=10`, {
          headers: { 'Authorization': `Bearer ${token}` },
        });

        if (response.ok) {
          const data = await response.json();
          setPublicLinks(Array.isArray(data) ? data : data.results || []);
          setTotalPages(data.count ? Math.ceil(data.count / 10) : 1);
        }
      }
    } catch (err) {
      console.error('Error:', err);
      setError('Failed to load shares. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  // Create public link
  const createPublicLink = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (!createLinkForm.file_id) {
      setError('Please select a file');
      return;
    }

    try {
      const token = localStorage.getItem('token');
      const response = await fetch('/api/shares/create-public/', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          file_id: createLinkForm.file_id,
          expiry_days: parseInt(createLinkForm.expiry_days),
          password: createLinkForm.password || null,
          download_limit: createLinkForm.download_limit ? parseInt(createLinkForm.download_limit) : null,
        }),
      });

      if (response.ok) {
        const data = await response.json();
        setPublicLinks([data, ...publicLinks]);
        setSuccess('Public link created successfully!');
        setShowCreateModal(false);
        setCreateLinkForm({
          file_id: '',
          expiry_days: '7',
          password: '',
          download_limit: '',
        });
        setTimeout(() => setSuccess(''), 3000);
      } else {
        setError('Failed to create public link');
      }
    } catch (err) {
      console.error('Error:', err);
      setError('Failed to create public link. Please try again.');
    }
  };

  // Revoke share
  const revokeShare = async (shareId) => {
    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`/api/shares/${shareId}/`, {
        method: 'DELETE',
        headers: { 'Authorization': `Bearer ${token}` },
      });

      if (response.ok) {
        setMyShares(myShares.filter(s => s.id !== shareId));
        setSuccess('Share revoked successfully!');
        setShowRevokeConfirm(null);
        setTimeout(() => setSuccess(''), 3000);
      }
    } catch (err) {
      console.error('Error:', err);
      setError('Failed to revoke share');
    }
  };

  // Delete public link
  const deletePublicLink = async (linkId) => {
    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`/api/shares/${linkId}/`, {
        method: 'DELETE',
        headers: { 'Authorization': `Bearer ${token}` },
      });

      if (response.ok) {
        setPublicLinks(publicLinks.filter(l => l.id !== linkId));
        setSuccess('Public link deleted successfully!');
        setShowDeleteLinkConfirm(null);
        setTimeout(() => setSuccess(''), 3000);
      }
    } catch (err) {
      console.error('Error:', err);
      setError('Failed to delete public link');
    }
  };

  // Copy to clipboard
  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text);
    setSuccess('Link copied to clipboard!');
    setTimeout(() => setSuccess(''), 2000);
  };

  // Format date
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  };

  // Check if link is expired
  const isExpired = (expiryDate) => {
    return new Date(expiryDate) < new Date();
  };

  // Loading state
  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center py-12 sm:py-16">
        <div className="w-12 h-12 sm:w-16 sm:h-16 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin mb-4"></div>
        <p className="text-slate-600 font-semibold text-sm sm:text-base">Loading shares...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      {/* Header */}
      <div className="bg-white border-b border-slate-200 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8 py-4 sm:py-6">
          <div className="flex items-center justify-between">
            <h1 className="text-2xl sm:text-3xl font-black text-slate-900">
              👥 Shares
            </h1>
            <button
              onClick={() => setShowCreateModal(true)}
              className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-4 sm:px-6 py-2 sm:py-3 rounded-lg sm:rounded-xl font-bold text-xs sm:text-sm hover:shadow-lg transition-all"
            >
              <i className="fas fa-link"></i>
              <span>Create Public Link</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8 py-6 sm:py-8">
        {/* Alert Messages */}
        {error && (
          <div className="mb-6 p-4 bg-red-50 border-l-4 border-red-500 rounded-lg">
            <div className="flex items-start gap-3">
              <i className="fas fa-exclamation-circle text-red-500 text-lg flex-shrink-0 mt-0.5"></i>
              <p className="text-red-700 text-sm font-medium">{error}</p>
            </div>
          </div>
        )}

        {success && (
          <div className="mb-6 p-4 bg-green-50 border-l-4 border-green-500 rounded-lg">
            <div className="flex items-start gap-3">
              <i className="fas fa-check-circle text-green-500 text-lg flex-shrink-0 mt-0.5"></i>
              <p className="text-green-700 text-sm font-medium">{success}</p>
            </div>
          </div>
        )}

        {/* Tabs */}
        <div className="bg-white rounded-lg sm:rounded-xl shadow-sm border border-slate-200 mb-6">
          <div className="flex border-b border-slate-200 overflow-x-auto">
            <button
              onClick={() => {
                setActiveTab('shared-by-me');
                setCurrentPage(1);
              }}
              className={`flex-1 px-4 sm:px-6 py-3 sm:py-4 font-bold text-sm sm:text-base transition-colors whitespace-nowrap ${
                activeTab === 'shared-by-me'
                  ? 'text-blue-600 border-b-2 border-blue-600'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              📤 Shared by Me
            </button>
            <button
              onClick={() => {
                setActiveTab('shared-with-me');
                setCurrentPage(1);
              }}
              className={`flex-1 px-4 sm:px-6 py-3 sm:py-4 font-bold text-sm sm:text-base transition-colors whitespace-nowrap ${
                activeTab === 'shared-with-me'
                  ? 'text-blue-600 border-b-2 border-blue-600'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              📥 Shared with Me
            </button>
            <button
              onClick={() => {
                setActiveTab('public-links');
                setCurrentPage(1);
              }}
              className={`flex-1 px-4 sm:px-6 py-3 sm:py-4 font-bold text-sm sm:text-base transition-colors whitespace-nowrap ${
                activeTab === 'public-links'
                  ? 'text-blue-600 border-b-2 border-blue-600'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              🔗 Public Links
            </button>
          </div>

          {/* Tab Content */}
          <div className="p-6 sm:p-8">
            {/* Shared by Me Tab */}
            {activeTab === 'shared-by-me' && (
              <div className="space-y-4">
                {myShares.length > 0 ? (
                  <>
                    {myShares.map((share) => (
                      <div
                        key={share.id}
                        className="flex items-center justify-between p-4 bg-slate-50 rounded-lg hover:bg-slate-100 transition-colors"
                      >
                        <div className="flex-1 min-w-0">
                          <p className="font-bold text-slate-900 text-sm sm:text-base truncate">
                            {share.filename || share.file_name}
                          </p>
                          <div className="flex flex-col sm:flex-row sm:gap-4 gap-1 text-xs sm:text-sm text-slate-600 mt-2">
                            <span>👤 {share.shared_with_name || share.shared_with_email}</span>
                            <span>🔐 {share.permission?.toUpperCase() || 'VIEW'}</span>
                            <span>📅 {formatDate(share.created_at)}</span>
                          </div>
                        </div>

                        <button
                          onClick={() => setShowRevokeConfirm(share.id)}
                          className="ml-4 flex-shrink-0 p-2 text-red-600 hover:bg-red-100 rounded-lg transition-all"
                          title="Revoke access"
                        >
                          <i className="fas fa-trash-alt"></i>
                        </button>
                      </div>
                    ))}
                  </>
                ) : (
                  <div className="text-center py-8">
                    <i className="fas fa-share-alt text-4xl text-slate-300 mb-3 block"></i>
                    <p className="text-slate-600 font-semibold">You haven't shared any files yet</p>
                  </div>
                )}
              </div>
            )}

            {/* Shared with Me Tab */}
            {activeTab === 'shared-with-me' && (
              <div className="space-y-4">
                {sharedWithMe.length > 0 ? (
                  <>
                    {sharedWithMe.map((share) => (
                      <div
                        key={share.id}
                        className="flex items-center justify-between p-4 bg-slate-50 rounded-lg hover:bg-slate-100 transition-colors"
                      >
                        <div className="flex-1 min-w-0">
                          <p className="font-bold text-slate-900 text-sm sm:text-base truncate">
                            {share.filename || share.file_name}
                          </p>
                          <div className="flex flex-col sm:flex-row sm:gap-4 gap-1 text-xs sm:text-sm text-slate-600 mt-2">
                            <span>👤 Shared by {share.shared_by_name || share.shared_by_email}</span>
                            <span>🔐 {share.permission?.toUpperCase() || 'VIEW'}</span>
                            <span>📅 {formatDate(share.created_at)}</span>
                          </div>
                        </div>

                        <button
                          onClick={() => navigate(`/files/${share.file_id}`)}
                          className="ml-4 flex-shrink-0 px-3 sm:px-4 py-2 bg-blue-600 text-white rounded-lg text-xs sm:text-sm font-bold hover:bg-blue-700 transition-all"
                        >
                          <i className="fas fa-eye mr-1"></i>
                          <span className="hidden sm:inline">View</span>
                        </button>
                      </div>
                    ))}
                  </>
                ) : (
                  <div className="text-center py-8">
                    <i className="fas fa-inbox text-4xl text-slate-300 mb-3 block"></i>
                    <p className="text-slate-600 font-semibold">No files shared with you yet</p>
                  </div>
                )}
              </div>
            )}

            {/* Public Links Tab */}
            {activeTab === 'public-links' && (
              <div className="space-y-4">
                {publicLinks.length > 0 ? (
                  <>
                    {publicLinks.map((link) => (
                      <div
                        key={link.id}
                        className="p-4 bg-slate-50 rounded-lg hover:bg-slate-100 transition-colors"
                      >
                        <div className="flex items-start justify-between mb-3">
                          <div className="flex-1 min-w-0">
                            <p className="font-bold text-slate-900 text-sm sm:text-base truncate">
                              {link.filename || link.file_name}
                            </p>
                            <div className="flex flex-col sm:flex-row sm:gap-4 gap-1 text-xs sm:text-sm text-slate-600 mt-1">
                              <span>📅 Created: {formatDate(link.created_at)}</span>
                              {link.expiry_date && (
                                <span className={isExpired(link.expiry_date) ? 'text-red-600 font-bold' : ''}>
                                  ⏰ Expires: {formatDate(link.expiry_date)}
                                </span>
                              )}
                              {link.download_limit && (
                                <span>📊 Downloads: {link.download_count || 0}/{link.download_limit}</span>
                              )}
                            </div>
                          </div>

                          <button
                            onClick={() => setShowDeleteLinkConfirm(link.id)}
                            className="ml-4 flex-shrink-0 p-2 text-red-600 hover:bg-red-100 rounded-lg transition-all"
                            title="Delete link"
                          >
                            <i className="fas fa-trash-alt"></i>
                          </button>
                        </div>

                        {/* Public Link */}
                        <div className="flex gap-2 items-center mt-3">
                          <input
                            type="text"
                            value={`${window.location.origin}/shares/public/${link.share_token}/`}
                            readOnly
                            className="flex-1 px-3 py-2 bg-white border border-slate-300 rounded text-xs sm:text-sm text-slate-600"
                          />
                          <button
                            onClick={() =>
                              copyToClipboard(`${window.location.origin}/shares/public/${link.share_token}/`)
                            }
                            className="flex-shrink-0 px-3 py-2 bg-blue-600 text-white rounded text-xs font-bold hover:bg-blue-700 transition-all"
                          >
                            <i className="fas fa-copy"></i>
                          </button>
                        </div>
                      </div>
                    ))}
                  </>
                ) : (
                  <div className="text-center py-8">
                    <i className="fas fa-link text-4xl text-slate-300 mb-3 block"></i>
                    <p className="text-slate-600 font-semibold">No public links created yet</p>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="flex items-center justify-center gap-2 mt-6">
            <button
              onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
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
              onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
              disabled={currentPage === totalPages}
              className="px-3 sm:px-4 py-2 rounded-lg border border-slate-300 text-slate-700 font-semibold hover:bg-slate-50 disabled:opacity-50 disabled:cursor-not-allowed text-xs sm:text-sm"
            >
              Next →
            </button>
          </div>
        )}
      </div>

      {/* Create Public Link Modal */}
      {showCreateModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg shadow-xl max-w-md w-full p-6 animate-fadeIn">
            <h3 className="text-lg font-bold text-slate-900 mb-4">Create Public Link</h3>

            <form onSubmit={createPublicLink} className="space-y-4">
              {/* File Input */}
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2">File</label>
                <input
                  type="text"
                  placeholder="Enter file ID or URL"
                  value={createLinkForm.file_id}
                  onChange={(e) => setCreateLinkForm({ ...createLinkForm, file_id: e.target.value })}
                  className="w-full px-4 py-2 border-2 border-slate-200 hover:border-slate-300 focus:border-blue-500 focus:bg-white rounded-lg focus:outline-none focus:ring-4 focus:ring-blue-200 transition-all text-sm"
                />
              </div>

              {/* Expiry Days */}
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2">Expires in (days)</label>
                <select
                  value={createLinkForm.expiry_days}
                  onChange={(e) => setCreateLinkForm({ ...createLinkForm, expiry_days: e.target.value })}
                  className="w-full px-4 py-2 border-2 border-slate-200 hover:border-slate-300 focus:border-blue-500 rounded-lg focus:outline-none focus:ring-4 focus:ring-blue-200 transition-all text-sm cursor-pointer"
                >
                  <option value="1">1 day</option>
                  <option value="7">7 days</option>
                  <option value="30">30 days</option>
                  <option value="90">90 days</option>
                  <option value="365">1 year</option>
                </select>
              </div>

              {/* Password */}
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2">Password (optional)</label>
                <input
                  type="password"
                  placeholder="Leave empty for no password"
                  value={createLinkForm.password}
                  onChange={(e) => setCreateLinkForm({ ...createLinkForm, password: e.target.value })}
                  className="w-full px-4 py-2 border-2 border-slate-200 hover:border-slate-300 focus:border-blue-500 focus:bg-white rounded-lg focus:outline-none focus:ring-4 focus:ring-blue-200 transition-all text-sm"
                />
              </div>

              {/* Download Limit */}
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2">Download Limit (optional)</label>
                <input
                  type="number"
                  placeholder="Leave empty for unlimited"
                  value={createLinkForm.download_limit}
                  onChange={(e) => setCreateLinkForm({ ...createLinkForm, download_limit: e.target.value })}
                  className="w-full px-4 py-2 border-2 border-slate-200 hover:border-slate-300 focus:border-blue-500 focus:bg-white rounded-lg focus:outline-none focus:ring-4 focus:ring-blue-200 transition-all text-sm"
                />
              </div>

              {/* Buttons */}
              <div className="flex gap-3 pt-4">
                <button
                  type="button"
                  onClick={() => setShowCreateModal(false)}
                  className="flex-1 px-4 py-2 border border-slate-300 text-slate-700 rounded-lg font-bold text-sm hover:bg-slate-50 transition-all"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg font-bold text-sm hover:bg-blue-700 transition-all"
                >
                  Create Link
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Revoke Confirmation Modal */}
      {showRevokeConfirm && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg shadow-xl max-w-sm w-full p-6 animate-fadeIn">
            <h3 className="text-lg font-bold text-slate-900 mb-2">Revoke Access?</h3>
            <p className="text-slate-600 text-sm mb-6">
              This user will no longer have access to this file.
            </p>
            <div className="flex gap-3">
              <button
                onClick={() => setShowRevokeConfirm(null)}
                className="flex-1 px-4 py-2 border border-slate-300 text-slate-700 rounded-lg font-bold text-sm hover:bg-slate-50 transition-all"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  revokeShare(showRevokeConfirm);
                }}
                className="flex-1 px-4 py-2 bg-red-600 text-white rounded-lg font-bold text-sm hover:bg-red-700 transition-all"
              >
                Revoke
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Delete Link Confirmation Modal */}
      {showDeleteLinkConfirm && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg shadow-xl max-w-sm w-full p-6 animate-fadeIn">
            <h3 className="text-lg font-bold text-slate-900 mb-2">Delete Public Link?</h3>
            <p className="text-slate-600 text-sm mb-6">
              Anyone with the link will no longer be able to access this file.
            </p>
            <div className="flex gap-3">
              <button
                onClick={() => setShowDeleteLinkConfirm(null)}
                className="flex-1 px-4 py-2 border border-slate-300 text-slate-700 rounded-lg font-bold text-sm hover:bg-slate-50 transition-all"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  deletePublicLink(showDeleteLinkConfirm);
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

export default SharesPage;