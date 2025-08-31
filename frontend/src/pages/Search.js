import React, { useState, useEffect } from 'react';
import { useProfile } from '../contexts/ProfileContext';
import { Search as SearchIcon, ExternalLink, Github, Calendar, Star, Code, User, Briefcase } from 'lucide-react';

const Search = () => {
  const { search } = useProfile();
  const [query, setQuery] = useState('');
  const [searchType, setSearchType] = useState('all');
  const [results, setResults] = useState({});
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [suggestions, setSuggestions] = useState([]);

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!query.trim()) return;

    setLoading(true);
    setError(null);

    try {
      const searchResults = await search(query, searchType);
      setResults(searchResults.results || {});
    } catch (err) {
      setError('Search failed. Please try again.');
      console.error('Search error:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleQueryChange = (value) => {
    setQuery(value);
    // Clear results when query changes
    if (value !== query) {
      setResults({});
    }
  };

  const getResultCount = () => {
    return Object.values(results).reduce((total, items) => total + (items?.length || 0), 0);
  };

  const formatDate = (date) => {
    return new Date(date).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short'
    });
  };

  const renderProfileResults = (profiles) => {
    if (!profiles || profiles.length === 0) return null;

    return (
      <div className="space-y-4">
        <h3 className="text-lg font-semibold text-gray-900 flex items-center">
          <User className="h-5 w-5 mr-2" />
          Profiles ({profiles.length})
        </h3>
        
        {profiles.map((profile) => (
          <div key={profile._id} className="card">
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <h4 className="text-lg font-semibold text-gray-900">{profile.name}</h4>
                <p className="text-gray-600">{profile.email}</p>
                {profile.bio && (
                  <p className="text-gray-700 mt-2 text-balance">{profile.bio}</p>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    );
  };

  const renderProjectResults = (projects) => {
    if (!projects || projects.length === 0) return null;

    return (
      <div className="space-y-4">
        <h3 className="text-lg font-semibold text-gray-900 flex items-center">
          <Briefcase className="h-5 w-5 mr-2" />
          Projects ({projects.length})
        </h3>
        
        <div className="grid md:grid-cols-2 gap-4">
          {projects.map((project) => (
            <div key={project._id} className="card">
              <div className="flex items-start justify-between mb-2">
                <h4 className="text-lg font-semibold text-gray-900">{project.title}</h4>
                {project.featured && (
                  <span className="badge-featured flex items-center">
                    <Star className="h-3 w-3 mr-1" />
                    Featured
                  </span>
                )}
              </div>
              
              <p className="text-gray-600 text-sm mb-3 line-clamp-2">
                {project.description}
              </p>
              
              <div className="flex flex-wrap gap-2 mb-3">
                {project.skills?.slice(0, 3).map((skill) => (
                  <span key={skill} className="badge-skill">{skill}</span>
                ))}
                {project.skills?.length > 3 && (
                  <span className="badge-skill">+{project.skills.length - 3}</span>
                )}
              </div>
              
              <div className="flex items-center justify-between text-sm text-gray-500">
                <span>{formatDate(project.startDate)}</span>
                <div className="flex space-x-2">
                  {project.links?.github && (
                    <a 
                      href={project.links.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-gray-400 hover:text-gray-600"
                    >
                      <Github className="h-4 w-4" />
                    </a>
                  )}
                  {project.links?.live && (
                    <a 
                      href={project.links.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-gray-400 hover:text-gray-600"
                    >
                      <ExternalLink className="h-4 w-4" />
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  };

  const renderSkillResults = (skills) => {
    if (!skills || skills.length === 0) return null;

    return (
      <div className="space-y-4">
        <h3 className="text-lg font-semibold text-gray-900 flex items-center">
          <Code className="h-5 w-5 mr-2" />
          Skills ({skills.length})
        </h3>
        
        <div className="grid md:grid-cols-3 gap-4">
          {skills.map((skill) => (
            <div key={skill._id} className="card">
              <div className="flex items-start justify-between mb-2">
                <h4 className="text-lg font-semibold text-gray-900 capitalize">{skill.name}</h4>
                <span className="badge-skill capitalize">{skill.category}</span>
              </div>
              
              <div className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-600">Proficiency:</span>
                  <span className="text-primary-600 font-medium capitalize">{skill.proficiency}</span>
                </div>
                
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-600">Usage:</span>
                  <span className="text-primary-600 font-medium">{skill.usageCount}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="text-center">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Search</h1>
        <p className="text-gray-600">Search across profiles, projects, and skills</p>
      </div>

      {/* Search Form */}
      <div className="card">
        <form onSubmit={handleSearch} className="space-y-4">
          <div className="flex gap-4">
            <div className="flex-1 relative">
              <SearchIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search for anything..."
                value={query}
                onChange={(e) => handleQueryChange(e.target.value)}
                className="input pl-10 text-lg"
                required
              />
            </div>
            
            <select
              value={searchType}
              onChange={(e) => setSearchType(e.target.value)}
              className="input"
            >
              <option value="all">All</option>
              <option value="profile">Profiles</option>
              <option value="projects">Projects</option>
              <option value="skills">Skills</option>
            </select>
            
            <button 
              type="submit" 
              className="btn-primary px-8"
              disabled={loading}
            >
              {loading ? 'Searching...' : 'Search'}
            </button>
          </div>
        </form>
      </div>

      {/* Search Results */}
      {Object.keys(results).length > 0 && (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-semibold text-gray-900">
              Search Results for "{query}"
            </h2>
            <div className="text-gray-600">
              {getResultCount()} result{getResultCount() !== 1 ? 's' : ''} found
            </div>
          </div>

          {renderProfileResults(results.profiles)}
          {renderProjectResults(results.projects)}
          {renderSkillResults(results.skills)}

          {getResultCount() === 0 && (
            <div className="text-center py-12">
              <div className="text-gray-600 text-lg">No results found for "{query}"</div>
              <p className="text-gray-500 mt-2">Try different keywords or search type</p>
            </div>
          )}
        </div>
      )}

      {/* No Results State */}
      {query && !loading && Object.keys(results).length === 0 && !error && (
        <div className="text-center py-12">
          <SearchIcon className="h-16 w-16 text-gray-300 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">Ready to search</h3>
          <p className="text-gray-600">Enter a search query above to find profiles, projects, and skills</p>
        </div>
      )}

      {/* Error State */}
      {error && (
        <div className="text-center py-12">
          <div className="text-red-600 text-lg font-medium">{error}</div>
          <button 
            onClick={() => setError(null)} 
            className="mt-4 btn-outline"
          >
            Try Again
          </button>
        </div>
      )}

      {/* Search Tips */}
      <div className="card">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Search Tips</h2>
        <div className="grid md:grid-cols-2 gap-4 text-sm text-gray-600">
          <div>
            <h3 className="font-medium text-gray-900 mb-2">Search Types</h3>
            <ul className="space-y-1">
              <li>• <strong>All:</strong> Search across everything</li>
              <li>• <strong>Profiles:</strong> Find candidate information</li>
              <li>• <strong>Projects:</strong> Discover portfolio projects</li>
              <li>• <strong>Skills:</strong> Find technical expertise</li>
            </ul>
          </div>
          
          <div>
            <h3 className="font-medium text-gray-900 mb-2">Search Examples</h3>
            <ul className="space-y-1">
              <li>• <strong>React</strong> - Find React projects and skills</li>
              <li>• <strong>JavaScript</strong> - Search for JS expertise</li>
              <li>• <strong>E-commerce</strong> - Find related projects</li>
              <li>• <strong>Full-stack</strong> - Search for full-stack skills</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Search;
