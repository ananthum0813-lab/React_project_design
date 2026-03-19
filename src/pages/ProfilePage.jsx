import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const ProfilePage = () => {
  const navigate = useNavigate();

  // State Management
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [activeTab, setActiveTab] = useState('profile'); // profile, password, preferences

  // Profile Form State
  const [profile, setProfile] = useState({
    first_name: '',
    last_name: '',
    email: '',
    phone: '',
    bio: '',
    profile_picture: null,
  });

  // Password Form State
  const [passwords, setPasswords] = useState({
    current_password: '',
    new_password: '',
    confirm_password: '',
  });

  // Preferences State
  const [preferences, setPreferences] = useState({
    notifications_email: true,
    notifications_push: true,
    theme: 'light',
    language: 'en',
  });

  const [profilePicturePreview, setProfilePicturePreview] = useState(null);

  // Fetch user profile
  useEffect(() => {
    fetchUserProfile();
  }, []);

  // Fetch user profile from API
  const fetchUserProfile = async () => {
    setLoading(true);
    setError('');

    try {
      const token = localStorage.getItem('token');
      const response = await fetch('/api/user/profile/', {
        headers: {
          'Authorization': `Bearer ${token}`,
        },
      });

      if (response.ok) {
        const data = await response.json();
        setProfile({
          first_name: data.first_name || '',
          last_name: data.last_name || '',
          email: data.email || '',
          phone: data.phone || '',
          bio: data.bio || '',
          profile_picture: data.profile_picture || null,
        });

        // Set preview image
        if (data.profile_picture) {
          setProfilePicturePreview(data.profile_picture);
        }

        // Fetch preferences
        fetchPreferences();
      } else {
        setError('Failed to load profile');
      }
    } catch (err) {
      console.error('Error:', err);
      setError('Failed to load profile. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  // Fetch user preferences
  const fetchPreferences = async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await fetch('/api/user/settings/', {
        headers: {
          'Authorization': `Bearer ${token}`,
        },
      });

      if (response.ok) {
        const data = await response.json();
        setPreferences({
          notifications_email: data.notifications_email !== false,
          notifications_push: data.notifications_push !== false,
          theme: data.theme || 'light',
          language: data.language || 'en',
        });
      }
    } catch (err) {
      console.error('Error fetching preferences:', err);
    }
  };

  // Update profile
  const updateProfile = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    try {
      const token = localStorage.getItem('token');
      const formData = new FormData();
      formData.append('first_name', profile.first_name);
      formData.append('last_name', profile.last_name);
      formData.append('phone', profile.phone);
      formData.append('bio', profile.bio);

      if (profile.profile_picture && typeof profile.profile_picture !== 'string') {
        formData.append('profile_picture', profile.profile_picture);
      }

      const response = await fetch('/api/user/profile/', {
        method: 'PUT',
        headers: {
          'Authorization': `Bearer ${token}`,
        },
        body: formData,
      });

      if (response.ok) {
        const data = await response.json();
        setProfile(data);
        if (data.profile_picture) {
          setProfilePicturePreview(data.profile_picture);
        }
        setSuccess('Profile updated successfully!');
        setTimeout(() => setSuccess(''), 3000);
      } else {
        setError('Failed to update profile');
      }
    } catch (err) {
      console.error('Error:', err);
      setError('Failed to update profile. Please try again.');
    }
  };

  // Change password
  const changePassword = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    // Validate passwords
    if (passwords.new_password !== passwords.confirm_password) {
      setError('Passwords do not match');
      return;
    }

    if (passwords.new_password.length < 8) {
      setError('Password must be at least 8 characters');
      return;
    }

    try {
      const token = localStorage.getItem('token');
      const response = await fetch('/api/user/change-password/', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          current_password: passwords.current_password,
          new_password: passwords.new_password,
        }),
      });

      if (response.ok) {
        setSuccess('Password changed successfully!');
        setPasswords({
          current_password: '',
          new_password: '',
          confirm_password: '',
        });
        setTimeout(() => setSuccess(''), 3000);
      } else {
        const data = await response.json();
        setError(data.detail || 'Failed to change password');
      }
    } catch (err) {
      console.error('Error:', err);
      setError('Failed to change password. Please try again.');
    }
  };

  // Update preferences
  const updatePreferences = async () => {
    setError('');
    setSuccess('');

    try {
      const token = localStorage.getItem('token');
      const response = await fetch('/api/user/settings/', {
        method: 'PUT',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(preferences),
      });

      if (response.ok) {
        setSuccess('Preferences updated successfully!');
        setTimeout(() => setSuccess(''), 3000);
      } else {
        setError('Failed to update preferences');
      }
    } catch (err) {
      console.error('Error:', err);
      setError('Failed to update preferences. Please try again.');
    }
  };

  // Handle profile picture change
  const handleProfilePictureChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      // Set the file object
      setProfile({ ...profile, profile_picture: file });

      // Create preview
      const reader = new FileReader();
      reader.onloadend = () => {
        setProfilePicturePreview(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  // Handle profile form change
  const handleProfileChange = (e) => {
    const { name, value } = e.target;
    setProfile({ ...profile, [name]: value });
  };

  // Handle password form change
  const handlePasswordChange = (e) => {
    const { name, value } = e.target;
    setPasswords({ ...passwords, [name]: value });
  };

  // Handle preferences change
  const handlePreferencesChange = (e) => {
    const { name, value, type, checked } = e.target;
    setPreferences({
      ...preferences,
      [name]: type === 'checkbox' ? checked : value,
    });
  };

  // Loading state
  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center py-12 sm:py-16">
        <div className="w-12 h-12 sm:w-16 sm:h-16 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin mb-4"></div>
        <p className="text-slate-600 font-semibold text-sm sm:text-base">Loading profile...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      {/* Header */}
      <div className="bg-white border-b border-slate-200 sticky top-0 z-40">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 md:px-8 py-4 sm:py-6">
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900">
            👤 Profile
          </h1>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 md:px-8 py-6 sm:py-8">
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
          <div className="flex border-b border-slate-200">
            <button
              onClick={() => setActiveTab('profile')}
              className={`flex-1 px-4 sm:px-6 py-3 sm:py-4 font-bold text-sm sm:text-base transition-colors ${
                activeTab === 'profile'
                  ? 'text-blue-600 border-b-2 border-blue-600'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              👤 Profile
            </button>
            <button
              onClick={() => setActiveTab('password')}
              className={`flex-1 px-4 sm:px-6 py-3 sm:py-4 font-bold text-sm sm:text-base transition-colors ${
                activeTab === 'password'
                  ? 'text-blue-600 border-b-2 border-blue-600'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              🔒 Password
            </button>
            <button
              onClick={() => setActiveTab('preferences')}
              className={`flex-1 px-4 sm:px-6 py-3 sm:py-4 font-bold text-sm sm:text-base transition-colors ${
                activeTab === 'preferences'
                  ? 'text-blue-600 border-b-2 border-blue-600'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              ⚙️ Preferences
            </button>
          </div>

          {/* Tab Content */}
          <div className="p-6 sm:p-8">
            {/* Profile Tab */}
            {activeTab === 'profile' && (
              <form onSubmit={updateProfile} className="space-y-6">
                {/* Profile Picture */}
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-4">
                    Profile Picture
                  </label>
                  <div className="flex flex-col sm:flex-row gap-6 items-start sm:items-end">
                    {/* Picture Preview */}
                    <div className="w-24 h-24 sm:w-32 sm:h-32 bg-gradient-to-br from-blue-400 to-indigo-600 rounded-xl flex items-center justify-center text-white overflow-hidden flex-shrink-0">
                      {profilePicturePreview ? (
                        <img
                          src={profilePicturePreview}
                          alt="Profile"
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <i className="fas fa-user text-4xl"></i>
                      )}
                    </div>

                    {/* Upload Button */}
                    <div>
                      <label className="inline-flex items-center gap-2 px-4 sm:px-6 py-2 sm:py-3 bg-blue-600 text-white rounded-lg font-bold text-sm hover:bg-blue-700 transition-all cursor-pointer">
                        <i className="fas fa-camera"></i>
                        <span>Change Picture</span>
                        <input
                          type="file"
                          accept="image/*"
                          onChange={handleProfilePictureChange}
                          className="hidden"
                        />
                      </label>
                      <p className="text-xs sm:text-sm text-slate-600 mt-2">
                        Max 5MB. JPG, PNG, GIF
                      </p>
                    </div>
                  </div>
                </div>

                {/* Form Fields */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
                  {/* First Name */}
                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-2">
                      First Name
                    </label>
                    <input
                      type="text"
                      name="first_name"
                      value={profile.first_name}
                      onChange={handleProfileChange}
                      className="w-full px-4 py-3 bg-slate-50 border-2 border-slate-200 hover:border-slate-300 focus:border-blue-500 focus:bg-white rounded-lg focus:outline-none focus:ring-4 focus:ring-blue-200 transition-all text-sm"
                      placeholder="John"
                    />
                  </div>

                  {/* Last Name */}
                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-2">
                      Last Name
                    </label>
                    <input
                      type="text"
                      name="last_name"
                      value={profile.last_name}
                      onChange={handleProfileChange}
                      className="w-full px-4 py-3 bg-slate-50 border-2 border-slate-200 hover:border-slate-300 focus:border-blue-500 focus:bg-white rounded-lg focus:outline-none focus:ring-4 focus:ring-blue-200 transition-all text-sm"
                      placeholder="Doe"
                    />
                  </div>
                </div>

                {/* Email (Read-only) */}
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2">
                    Email Address
                  </label>
                  <input
                    type="email"
                    value={profile.email}
                    disabled
                    className="w-full px-4 py-3 bg-slate-100 border-2 border-slate-200 rounded-lg text-slate-600 text-sm cursor-not-allowed"
                  />
                  <p className="text-xs text-slate-500 mt-1">
                    Email cannot be changed. Contact support if needed.
                  </p>
                </div>

                {/* Phone */}
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={profile.phone}
                    onChange={handleProfileChange}
                    className="w-full px-4 py-3 bg-slate-50 border-2 border-slate-200 hover:border-slate-300 focus:border-blue-500 focus:bg-white rounded-lg focus:outline-none focus:ring-4 focus:ring-blue-200 transition-all text-sm"
                    placeholder="+1 (555) 000-0000"
                  />
                </div>

                {/* Bio */}
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2">
                    Bio
                  </label>
                  <textarea
                    name="bio"
                    value={profile.bio}
                    onChange={handleProfileChange}
                    rows="4"
                    className="w-full px-4 py-3 bg-slate-50 border-2 border-slate-200 hover:border-slate-300 focus:border-blue-500 focus:bg-white rounded-lg focus:outline-none focus:ring-4 focus:ring-blue-200 transition-all text-sm resize-none"
                    placeholder="Tell us about yourself..."
                  />
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  className="w-full sm:w-auto px-6 sm:px-8 py-3 sm:py-4 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-lg font-bold text-sm sm:text-base hover:shadow-lg transition-all"
                >
                  <i className="fas fa-save mr-2"></i>
                  Save Changes
                </button>
              </form>
            )}

            {/* Password Tab */}
            {activeTab === 'password' && (
              <form onSubmit={changePassword} className="space-y-6 max-w-md">
                {/* Current Password */}
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2">
                    Current Password
                  </label>
                  <input
                    type="password"
                    name="current_password"
                    value={passwords.current_password}
                    onChange={handlePasswordChange}
                    className="w-full px-4 py-3 bg-slate-50 border-2 border-slate-200 hover:border-slate-300 focus:border-blue-500 focus:bg-white rounded-lg focus:outline-none focus:ring-4 focus:ring-blue-200 transition-all text-sm"
                    placeholder="Enter your current password"
                    required
                  />
                </div>

                {/* New Password */}
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2">
                    New Password
                  </label>
                  <input
                    type="password"
                    name="new_password"
                    value={passwords.new_password}
                    onChange={handlePasswordChange}
                    className="w-full px-4 py-3 bg-slate-50 border-2 border-slate-200 hover:border-slate-300 focus:border-blue-500 focus:bg-white rounded-lg focus:outline-none focus:ring-4 focus:ring-blue-200 transition-all text-sm"
                    placeholder="Enter new password (min 8 characters)"
                    required
                  />
                  <p className="text-xs text-slate-500 mt-1">
                    Must be at least 8 characters long
                  </p>
                </div>

                {/* Confirm Password */}
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2">
                    Confirm Password
                  </label>
                  <input
                    type="password"
                    name="confirm_password"
                    value={passwords.confirm_password}
                    onChange={handlePasswordChange}
                    className="w-full px-4 py-3 bg-slate-50 border-2 border-slate-200 hover:border-slate-300 focus:border-blue-500 focus:bg-white rounded-lg focus:outline-none focus:ring-4 focus:ring-blue-200 transition-all text-sm"
                    placeholder="Confirm new password"
                    required
                  />
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  className="w-full sm:w-auto px-6 sm:px-8 py-3 sm:py-4 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-lg font-bold text-sm sm:text-base hover:shadow-lg transition-all"
                >
                  <i className="fas fa-key mr-2"></i>
                  Change Password
                </button>
              </form>
            )}

            {/* Preferences Tab */}
            {activeTab === 'preferences' && (
              <div className="space-y-6 max-w-md">
                {/* Notifications Section */}
                <div>
                  <h3 className="font-bold text-slate-900 mb-4">🔔 Notifications</h3>
                  <div className="space-y-3">
                    {/* Email Notifications */}
                    <label className="flex items-center gap-3 p-3 hover:bg-slate-50 rounded-lg cursor-pointer">
                      <input
                        type="checkbox"
                        name="notifications_email"
                        checked={preferences.notifications_email}
                        onChange={handlePreferencesChange}
                        className="w-5 h-5 rounded cursor-pointer"
                      />
                      <div>
                        <p className="font-semibold text-slate-900 text-sm">Email Notifications</p>
                        <p className="text-xs text-slate-600">Receive updates via email</p>
                      </div>
                    </label>

                    {/* Push Notifications */}
                    <label className="flex items-center gap-3 p-3 hover:bg-slate-50 rounded-lg cursor-pointer">
                      <input
                        type="checkbox"
                        name="notifications_push"
                        checked={preferences.notifications_push}
                        onChange={handlePreferencesChange}
                        className="w-5 h-5 rounded cursor-pointer"
                      />
                      <div>
                        <p className="font-semibold text-slate-900 text-sm">Push Notifications</p>
                        <p className="text-xs text-slate-600">Receive browser notifications</p>
                      </div>
                    </label>
                  </div>
                </div>

                {/* Display Section */}
                <div className="pt-6 border-t border-slate-200">
                  <h3 className="font-bold text-slate-900 mb-4">🎨 Display</h3>
                  <div className="space-y-3">
                    {/* Theme */}
                    <div>
                      <label className="block text-sm font-bold text-slate-700 mb-2">
                        Theme
                      </label>
                      <select
                        name="theme"
                        value={preferences.theme}
                        onChange={handlePreferencesChange}
                        className="w-full px-4 py-2 border-2 border-slate-200 hover:border-slate-300 focus:border-blue-500 focus:bg-white rounded-lg focus:outline-none focus:ring-4 focus:ring-blue-200 transition-all text-sm cursor-pointer"
                      >
                        <option value="light">☀️ Light</option>
                        <option value="dark">🌙 Dark</option>
                        <option value="auto">🔄 Auto (System)</option>
                      </select>
                    </div>

                    {/* Language */}
                    <div>
                      <label className="block text-sm font-bold text-slate-700 mb-2">
                        Language
                      </label>
                      <select
                        name="language"
                        value={preferences.language}
                        onChange={handlePreferencesChange}
                        className="w-full px-4 py-2 border-2 border-slate-200 hover:border-slate-300 focus:border-blue-500 focus:bg-white rounded-lg focus:outline-none focus:ring-4 focus:ring-blue-200 transition-all text-sm cursor-pointer"
                      >
                        <option value="en">🇺🇸 English</option>
                        <option value="es">🇪🇸 Spanish</option>
                        <option value="fr">🇫🇷 French</option>
                        <option value="de">🇩🇪 German</option>
                      </select>
                    </div>
                  </div>
                </div>

                {/* Save Button */}
                <button
                  onClick={updatePreferences}
                  className="w-full sm:w-auto px-6 sm:px-8 py-3 sm:py-4 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-lg font-bold text-sm sm:text-base hover:shadow-lg transition-all mt-6"
                >
                  <i className="fas fa-save mr-2"></i>
                  Save Preferences
                </button>
              </div>
            )}
          </div>
        </div>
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

export default ProfilePage;