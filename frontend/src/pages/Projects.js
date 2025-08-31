import React, { useState, useEffect } from 'react';
import { useProfile } from '../contexts/ProfileContext';
import { useAuth } from '../contexts/AuthContext';
import { ExternalLink, Github, Search, Plus, Edit, Trash2 } from 'lucide-react';
import ProjectForm from '../components/ProjectForm';

const Projects = () => {
  const { projects, loading, error, fetchProjects, createProject, updateProject, deleteProject } = useProfile();
  const { isAuthenticated } = useAuth();
  const [filteredProjects, setFilteredProjects] = useState([]);
  const [filters, setFilters] = useState({
    search: ''
  });
  const [showForm, setShowForm] = useState(false);
  const [formMode, setFormMode] = useState('create');
  const [editingProject, setEditingProject] = useState(null);

  useEffect(() => {
    loadProjects();
  }, []);

  const loadProjects = async () => {
    try {
      await fetchProjects();
    } catch (err) {
      console.error('Failed to load projects:', err);
    }
  };

  useEffect(() => {
    if (projects) {
      let filtered = [...projects];
      
      if (filters.search) {
        const searchLower = filters.search.toLowerCase();
        filtered = filtered.filter(project => 
          project.title.toLowerCase().includes(searchLower) ||
          project.description.toLowerCase().includes(searchLower)
        );
      }
      
      setFilteredProjects(filtered);
    }
  }, [projects, filters]);

  const handleFilterChange = (key, value) => {
    setFilters(prev => ({ ...prev, [key]: value }));
  };

  const clearFilters = () => {
    setFilters({
      search: ''
    });
  };

  const handleCreate = () => {
    setEditingProject(null);
    setFormMode('create');
    setShowForm(true);
  };

  const handleEdit = (project) => {
    setEditingProject(project);
    setFormMode('edit');
    setShowForm(true);
  };

  const handleDelete = async (projectId) => {
    if (window.confirm('Are you sure you want to delete this project? This action cannot be undone.')) {
      try {
        await deleteProject(projectId);
      } catch (error) {
        console.error('Delete error:', error);
      }
    }
  };

  const handleSave = async (projectData) => {
    try {
      if (formMode === 'create') {
        await createProject(projectData);
      } else {
        await updateProject(editingProject._id, projectData);
      }
      setShowForm(false);
      setEditingProject(null);
    } catch (error) {
      console.error('Save error:', error);
    }
  };

  const handleCancel = () => {
    setShowForm(false);
    setEditingProject(null);
  };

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
        <button 
          onClick={loadProjects} 
          className="mt-4 btn-primary"
        >
          Retry
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="text-center">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Projects</h1>
        <p className="text-gray-600">Explore my portfolio of projects and applications</p>
        
        {/* Create Project Button */}
        {isAuthenticated && (
          <div className="mt-6">
            <button
              onClick={handleCreate}
              className="btn-primary flex items-center mx-auto"
            >
              <Plus className="h-4 w-4 mr-2" />
              Create New Project
            </button>
          </div>
        )}
      </div>

      {/* Search */}
      <div className="card">
        <div className="flex gap-4">
          <div className="flex-1">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search projects..."
                value={filters.search}
                onChange={(e) => handleFilterChange('search', e.target.value)}
                className="input pl-10"
              />
            </div>
          </div>
          
          <button
            onClick={clearFilters}
            className="btn-outline"
          >
            Clear
          </button>
        </div>
      </div>

      {/* Projects Grid */}
      {filteredProjects.length > 0 ? (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project) => (
            <div key={project._id} className="card hover:shadow-md transition-shadow">
              <div className="mb-3">
                <h3 className="text-lg font-semibold text-gray-900">{project.title}</h3>
              </div>
              
              <p className="text-gray-600 text-sm mb-4 line-clamp-3">
                {project.description}
              </p>
              
              <div className="flex space-x-2 mb-4">
                {project.links && (
                  <a 
                    href={project.links}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 btn-primary text-center text-sm py-2"
                  >
                    <ExternalLink className="h-4 w-4 mr-1 inline" />
                    View Project
                  </a>
                )}
              </div>
              
              {/* CRUD Actions */}
              {isAuthenticated && (
                <div className="flex space-x-2 pt-3 border-t border-gray-200">
                  <button
                    onClick={() => handleEdit(project)}
                    className="flex-1 btn-outline text-sm py-2"
                  >
                    <Edit className="h-4 w-4 mr-1 inline" />
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(project._id)}
                    className="flex-1 btn-outline text-red-600 border-red-300 hover:bg-red-50 text-sm py-2"
                  >
                    <Trash2 className="h-4 w-4 mr-1 inline" />
                    Delete
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-12">
          <div className="text-gray-600 text-lg">No projects found</div>
          <button 
            onClick={clearFilters} 
            className="mt-4 btn-outline"
          >
            Clear Filters
          </button>
        </div>
      )}

      {/* Project Stats */}
      <div className="card">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">Project Statistics</h2>
        <div className="grid md:grid-cols-1 gap-4">
          <div className="text-center p-4 bg-gray-50 rounded-lg">
            <div className="text-2xl font-bold text-primary-600">{filteredProjects.length}</div>
            <div className="text-sm text-gray-600">Total Projects</div>
          </div>
        </div>
      </div>

      {/* Project Form Modal */}
      {showForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <ProjectForm
              project={editingProject}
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

export default Projects;
