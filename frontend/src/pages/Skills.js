import React, { useState, useEffect } from 'react';
import { useProfile } from '../contexts/ProfileContext';
import { useAuth } from '../contexts/AuthContext';
import { Code, Star, Plus, Edit, Trash2, Search } from 'lucide-react';
import SkillForm from '../components/SkillForm';

const Skills = () => {
  const { skills, loading, error, fetchSkills, createSkill, updateSkill, deleteSkill } = useProfile();
  const { isAuthenticated } = useAuth();
  const [filteredSkills, setFilteredSkills] = useState([]);
  const [filters, setFilters] = useState({
    proficiency: '',
    search: ''
  });
  const [showForm, setShowForm] = useState(false);
  const [formMode, setFormMode] = useState('create');
  const [editingSkill, setEditingSkill] = useState(null);

  useEffect(() => {
    loadSkills();
  }, []);

  const loadSkills = async () => {
    try {
      await fetchSkills();
    } catch (err) {
      console.error('Failed to load skills:', err);
    }
  };

  useEffect(() => {
    if (skills) {
      let filtered = [...skills];
      
      if (filters.proficiency) {
        filtered = filtered.filter(skill => skill.proficiencyLevel === filters.proficiency);
      }
      
      if (filters.search) {
        const searchLower = filters.search.toLowerCase();
        filtered = filtered.filter(skill => 
          skill.title.toLowerCase().includes(searchLower) ||
          skill.experience?.toLowerCase().includes(searchLower)
        );
      }
      
      setFilteredSkills(filtered);
    }
  }, [skills, filters]);

  const handleFilterChange = (key, value) => {
    setFilters(prev => ({ ...prev, [key]: value }));
  };

  const clearFilters = () => {
    setFilters({
      proficiency: '',
      search: ''
    });
  };

  const handleCreate = () => {
    setEditingSkill(null);
    setFormMode('create');
    setShowForm(true);
  };

  const handleEdit = (skill) => {
    setEditingSkill(skill);
    setFormMode('edit');
    setShowForm(true);
  };

  const handleDelete = async (skillId) => {
    if (window.confirm('Are you sure you want to delete this skill? This action cannot be undone.')) {
      try {
        await deleteSkill(skillId);
      } catch (error) {
        console.error('Delete error:', error);
      }
    }
  };

  const handleSave = async (skillData) => {
    try {
      if (formMode === 'create') {
        await createSkill(skillData);
      } else {
        await updateSkill(editingSkill._id, skillData);
      }
      setShowForm(false);
      setEditingSkill(null);
    } catch (error) {
      console.error('Save error:', error);
    }
  };

  const handleCancel = () => {
    setShowForm(false);
    setEditingSkill(null);
  };

  const getProficiencyColor = (proficiency) => {
    const colors = {
      beginner: 'text-green-600 bg-green-100',
      intermediate: 'text-yellow-600 bg-yellow-100',
      advanced: 'text-orange-600 bg-orange-100',
      expert: 'text-red-600 bg-red-100'
    };
    return colors[proficiency] || 'text-gray-600 bg-gray-100';
  };

  const getProficiencyLabel = (proficiency) => {
    const labels = {
      beginner: 'Beginner',
      intermediate: 'Intermediate',
      advanced: 'Advanced',
      expert: 'Expert'
    };
    return labels[proficiency] || proficiency;
  };

  const proficiencyLevels = [
    { value: 'beginner', label: 'Beginner' },
    { value: 'intermediate', label: 'Intermediate' },
    { value: 'advanced', label: 'Advanced' },
    { value: 'expert', label: 'Expert' }
  ];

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
          onClick={loadSkills} 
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
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Skills</h1>
        <p className="text-gray-600">Manage your technical skills and expertise</p>
        
        {/* Create Skill Button */}
        {isAuthenticated && (
          <div className="mt-6">
            <button
              onClick={handleCreate}
              className="btn-primary flex items-center mx-auto"
            >
              <Plus className="h-4 w-4 mr-2" />
              Add New Skill
            </button>
          </div>
        )}
      </div>

      {/* Filters */}
      <div className="card">
        <div className="flex flex-col lg:flex-row gap-4">
          <div className="flex-1">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search skills..."
                value={filters.search}
                onChange={(e) => handleFilterChange('search', e.target.value)}
                className="input pl-10"
              />
            </div>
          </div>
          
          <div className="flex gap-2">
            <select
              value={filters.proficiency}
              onChange={(e) => handleFilterChange('proficiency', e.target.value)}
              className="input"
            >
              <option value="">All Levels</option>
              {proficiencyLevels.map(level => (
                <option key={level.value} value={level.value}>
                  {level.label}
                </option>
              ))}
            </select>
            
            <button
              onClick={clearFilters}
              className="btn-outline"
            >
              Clear
            </button>
          </div>
        </div>
      </div>

      {/* Skills Grid */}
      {filteredSkills.length > 0 ? (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredSkills.map((skill) => (
            <div key={skill._id} className="card hover:shadow-md transition-shadow">
              <div className="flex items-start justify-between mb-3">
                <h3 className="text-lg font-semibold text-gray-900">{skill.title}</h3>
                <span className={`px-2 py-1 rounded-full text-xs font-medium ${getProficiencyColor(skill.proficiencyLevel)}`}>
                  {getProficiencyLabel(skill.proficiencyLevel)}
                </span>
              </div>
              
              {skill.experience && (
                <div className="mb-3">
                  <span className="text-sm text-gray-500 bg-gray-100 px-2 py-1 rounded">
                    {skill.experience}
                  </span>
                </div>
              )}
              
              {/* CRUD Actions */}
              {isAuthenticated && (
                <div className="flex space-x-2 pt-3 border-t border-gray-200">
                  <button
                    onClick={() => handleEdit(skill)}
                    className="flex-1 btn-outline text-sm py-2"
                  >
                    <Edit className="h-4 w-4 mr-1 inline" />
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(skill._id)}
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
          <div className="text-gray-600 text-lg">No skills found</div>
          <button 
            onClick={clearFilters} 
            className="mt-4 btn-outline"
          >
            Clear Filters
          </button>
        </div>
      )}

      {/* Skills Statistics */}
      <div className="card">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">Skills Statistics</h2>
        <div className="grid md:grid-cols-3 gap-4">
          <div className="text-center p-4 bg-gray-50 rounded-lg">
            <div className="text-2xl font-bold text-primary-600">{skills?.length || 0}</div>
            <div className="text-sm text-gray-600">Total Skills</div>
          </div>
          
          <div className="text-center p-4 bg-gray-50 rounded-lg">
            <div className="text-2xl font-bold text-primary-600">
              {skills?.filter(s => s.proficiencyLevel === 'expert').length || 0}
            </div>
            <div className="text-sm text-gray-600">Expert Level</div>
          </div>
          
          <div className="text-center p-4 bg-gray-50 rounded-lg">
            <div className="text-2xl font-bold text-primary-600">
              {skills?.filter(s => s.proficiencyLevel === 'beginner').length || 0}
            </div>
            <div className="text-sm text-gray-600">Beginner Level</div>
          </div>
        </div>
      </div>

      {/* Skill Form Modal */}
      {showForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <SkillForm
              skill={editingSkill}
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

export default Skills;
