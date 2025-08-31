import React, { useState } from 'react';
import { useProfile } from '../contexts/ProfileContext';
import { useAuth } from '../contexts/AuthContext';
import { Mail, ExternalLink, Github, Linkedin, Globe, Edit, Plus, Trash2 } from 'lucide-react';
import ProfileForm from '../components/ProfileForm';

const Profile = () => {
  const { profile, loading, error, createProfile, updateProfile, deleteProfile } = useProfile();
  const { isAuthenticated } = useAuth();
  const [showForm, setShowForm] = useState(false);
  const [formMode, setFormMode] = useState('edit');
  const [editingProfile, setEditingProfile] = useState(null);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-96">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center py-12">
        <div className="text-red-600 text-lg font-medium">{error}</div>
      </div>
    );
  }

  if (!profile) {
    return (
      <div className="text-center py-12">
        <div className="text-gray-600 text-lg mb-6">No profile found</div>
        {isAuthenticated && (
          <button
            onClick={handleCreate}
            className="btn-primary flex items-center mx-auto"
          >
            <Plus className="h-4 w-4 mr-2" />
            Create Your Profile
          </button>
        )}
      </div>
    );
  }

  const formatDate = (date) => {
    return new Date(date).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long'
    });
  };

  const handleEdit = () => {
    setEditingProfile(profile);
    setFormMode('edit');
    setShowForm(true);
  };

  const handleCreate = () => {
    setEditingProfile(null);
    setFormMode('create');
    setShowForm(true);
  };

  const handleSave = async (profileData) => {
    try {
      if (formMode === 'create') {
        await createProfile(profileData);
      } else {
        await updateProfile(profileData);
      }
      setShowForm(false);
      setEditingProfile(null);
    } catch (error) {
      console.error('Save error:', error);
    }
  };

  const handleDelete = async () => {
    if (window.confirm('Are you sure you want to delete your profile? This action cannot be undone.')) {
      try {
        await deleteProfile();
      } catch (error) {
        console.error('Delete error:', error);
      }
    }
  };

  const handleCancel = () => {
    setShowForm(false);
    setEditingProfile(null);
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="text-center">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">{profile.name}</h1>
        <p className="text-xl text-gray-600">{profile.email}</p>
        
        {/* CRUD Actions */}
        {isAuthenticated && (
          <div className="mt-6 flex justify-center space-x-4">
            <button
              onClick={handleEdit}
              className="btn-outline flex items-center"
            >
              <Edit className="h-4 w-4 mr-2" />
              Edit Profile
            </button>
            <button
              onClick={handleDelete}
              className="btn-outline text-red-600 border-red-300 hover:bg-red-50 flex items-center"
            >
              <Trash2 className="h-4 w-4 mr-2" />
              Delete Profile
            </button>
          </div>
        )}
      </div>

      {/* Contact & Links */}
      <div className="card">
        <h2 className="text-xl font-semibold text-gray-900 mb-4 flex items-center">
          <Mail className="h-5 w-5 mr-2" />
          Contact Information
        </h2>
        
        <div className="grid md:grid-cols-2 gap-6">
          <div className="space-y-3">
            <div className="flex items-center text-gray-600">
              <Mail className="h-5 w-5 mr-3 text-gray-400" />
              <a href={`mailto:${profile.email}`} className="hover:text-primary-600">
                {profile.email}
              </a>
            </div>
            
            {profile.github && (
              <div className="flex items-center text-gray-600">
                <Github className="h-5 w-5 mr-3 text-gray-400" />
                <a 
                  href={profile.github} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="hover:text-primary-600 flex items-center"
                >
                  GitHub Profile <ExternalLink className="h-4 w-4 ml-1" />
                </a>
              </div>
            )}
          </div>
          
          <div className="space-y-3">
            {profile.linkedin && (
              <div className="flex items-center text-gray-600">
                <Linkedin className="h-5 w-5 mr-3 text-gray-400" />
                <a 
                  href={profile.linkedin} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="hover:text-primary-600 flex items-center"
                >
                  LinkedIn Profile <ExternalLink className="h-4 w-4 ml-1" />
                </a>
              </div>
            )}
            
            {profile.portfolio && (
              <div className="flex items-center text-gray-600">
                <Globe className="h-5 w-5 mr-3 text-gray-400" />
                <a 
                  href={profile.portfolio} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="hover:text-primary-600 flex items-center"
                >
                  Portfolio Website <ExternalLink className="h-4 w-4 ml-1" />
                </a>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Additional Information */}
      <div className="card">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">Additional Information</h2>
        
        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <h3 className="font-medium text-gray-900 mb-2">Profile Created</h3>
            <p className="text-gray-600">
              {profile.createdAt ? formatDate(profile.createdAt) : 'N/A'}
            </p>
          </div>
          
          <div>
            <h3 className="font-medium text-gray-900 mb-2">Last Updated</h3>
            <p className="text-gray-600">
              {profile.updatedAt ? formatDate(profile.updatedAt) : 'N/A'}
            </p>
          </div>
        </div>
      </div>

      {/* Profile Form Modal */}
      {showForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <ProfileForm
              profile={editingProfile}
              onSave={handleSave}
              onCancel={handleCancel}
              mode={formMode}
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default Profile;
