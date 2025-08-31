import React, { createContext, useContext, useState, useEffect } from 'react';
import axios from 'axios';

const ProfileContext = createContext();

export const useProfile = () => {
  const context = useContext(ProfileContext);
  if (!context) {
    throw new Error('useProfile must be used within a ProfileProvider');
  }
  return context;
};

export const ProfileProvider = ({ children }) => {
  const [profile, setProfile] = useState(null);
  const [projects, setProjects] = useState([]);
  const [skills, setSkills] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // API base URL
  const API_BASE = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

  // Fetch profile data
  const fetchProfile = async () => {
    try {
      setLoading(true);
      const response = await axios.get(`${API_BASE}/profile`);
      setProfile(response.data);
      setError(null);
    } catch (err) {
      if (err.response?.status !== 404) {
        setError('Failed to fetch profile');
        console.error('Error fetching profile:', err);
      }
    } finally {
      setLoading(false);
    }
  };

  // Fetch projects
  const fetchProjects = async () => {
    try {
      setLoading(true);
      const response = await axios.get(`${API_BASE}/projects`);
      setProjects(response.data.projects || response.data);
      setError(null);
      return response.data;
    } catch (err) {
      setError('Failed to fetch projects');
      console.error('Error fetching projects:', err);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  // Fetch skills
  const fetchSkills = async () => {
    try {
      setLoading(true);
      const response = await axios.get(`${API_BASE}/skills`);
      setSkills(response.data.skills || response.data);
      setError(null);
      return response.data;
    } catch (err) {
      setError('Failed to fetch skills');
      console.error('Error fetching skills:', err);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  // Profile CRUD operations
  const createProfile = async (profileData) => {
    try {
      setLoading(true);
      const response = await axios.post(`${API_BASE}/profile`, profileData);
      setProfile(response.data);
      setError(null);
      return response.data;
    } catch (err) {
      setError('Failed to create profile');
      console.error('Error creating profile:', err);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const updateProfile = async (profileData) => {
    try {
      setLoading(true);
      const response = await axios.post(`${API_BASE}/profile`, profileData);
      setProfile(response.data);
      setError(null);
      return response.data;
    } catch (err) {
      setError('Failed to update profile');
      console.error('Error updating profile:', err);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const deleteProfile = async () => {
    try {
      setLoading(true);
      await axios.delete(`${API_BASE}/profile`);
      setProfile(null);
      setError(null);
    } catch (err) {
      setError('Failed to delete profile');
      console.error('Error deleting profile:', err);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  // Project CRUD operations
  const createProject = async (projectData) => {
    try {
      setLoading(true);
      const response = await axios.post(`${API_BASE}/projects`, projectData);
      // Refresh projects list
      await fetchProjects();
      setError(null);
      return response.data;
    } catch (err) {
      setError('Failed to create project');
      console.error('Error creating project:', err);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const updateProject = async (projectId, projectData) => {
    try {
      setLoading(true);
      const response = await axios.put(`${API_BASE}/projects/${projectId}`, projectData);
      // Refresh projects list
      await fetchProjects();
      setError(null);
      return response.data;
    } catch (err) {
      setError('Failed to update project');
      console.error('Error updating project:', err);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const deleteProject = async (projectId) => {
    try {
      setLoading(true);
      await axios.delete(`${API_BASE}/projects/${projectId}`);
      // Refresh projects list
      await fetchProjects();
      setError(null);
    } catch (err) {
      setError('Failed to delete project');
      console.error('Error deleting project:', err);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  // Skill CRUD operations
  const createSkill = async (skillData) => {
    try {
      setLoading(true);
      const response = await axios.post(`${API_BASE}/skills`, skillData);
      // Refresh skills list
      await fetchSkills();
      setError(null);
      return response.data;
    } catch (err) {
      setError('Failed to create skill');
      console.error('Error creating skill:', err);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const updateSkill = async (skillId, skillData) => {
    try {
      setLoading(true);
      const response = await axios.put(`${API_BASE}/skills/${skillId}`, skillData);
      // Refresh skills list
      await fetchSkills();
      setError(null);
      return response.data;
    } catch (err) {
      setError('Failed to update skill');
      console.error('Error updating skill:', err);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const deleteSkill = async (skillId) => {
    try {
      setLoading(true);
      await axios.delete(`${API_BASE}/skills/${skillId}`);
      // Refresh skills list
      await fetchSkills();
      setError(null);
    } catch (err) {
      setError('Failed to delete skill');
      console.error('Error deleting skill:', err);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  // Initialize data on mount
  useEffect(() => {
    const initializeData = async () => {
      try {
        await Promise.all([
          fetchProfile(),
          fetchProjects(),
          fetchSkills()
        ]);
      } catch (err) {
        console.error('Error initializing data:', err);
      }
    };

    initializeData();
  }, []);

  const value = {
    profile,
    projects,
    skills,
    loading,
    error,
    fetchProfile,
    fetchProjects,
    fetchSkills,
    // CRUD operations
    createProfile,
    updateProfile,
    deleteProfile,
    createProject,
    updateProject,
    deleteProject,
    createSkill,
    updateSkill,
    deleteSkill
  };

  return (
    <ProfileContext.Provider value={value}>
      {children}
    </ProfileContext.Provider>
  );
};
