import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useProfile } from '../contexts/ProfileContext';
import { ExternalLink, Github, Calendar, MapPin, Mail, Linkedin, Globe, Search, Briefcase, Code, User } from 'lucide-react';

const Home = () => {
  const { profile, projects, skills, loading, error, fetchTopSkills } = useProfile();
  const [topSkills, setTopSkills] = useState([]);
  const [healthStatus, setHealthStatus] = useState(null);

  useEffect(() => {
    const loadTopSkills = async () => {
      try {
        const skills = await fetchTopSkills(5);
        setTopSkills(skills);
      } catch (err) {
        console.error('Failed to load top skills:', err);
      }
    };

    const checkHealth = async () => {
      try {
        const health = await fetch('http://localhost:5000/health');
        if (health.ok) {
          const data = await health.json();
          setHealthStatus(data);
        }
      } catch (err) {
        console.error('Health check failed:', err);
      }
    };

    loadTopSkills();
    checkHealth();
  }, [fetchTopSkills]);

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
          onClick={() => window.location.reload()} 
          className="mt-4 btn-primary"
        >
          Retry
        </button>
      </div>
    );
  }

  const featuredProjects = projects.filter(p => p.featured).slice(0, 3);

  return (
    <div className="space-y-8">
      {/* Hero Section */}
      <div className="text-center py-12">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">
          Welcome to Predusk Playground
        </h1>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
          A comprehensive showcase of my skills, projects, and professional experience.
          Built with modern technologies and best practices.
        </p>
        
        {/* Health Status */}
        {healthStatus && (
          <div className="mt-6 inline-flex items-center px-4 py-2 bg-green-100 text-green-800 rounded-full">
            <div className="w-2 h-2 bg-green-500 rounded-full mr-2"></div>
            API Status: {healthStatus.status}
          </div>
        )}
      </div>

      {/* Profile Overview */}
      {profile && (
        <div className="card">
          <div className="flex flex-col lg:flex-row gap-8">
            <div className="flex-1">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">{profile.name}</h2>
              <p className="text-gray-600 mb-6 text-balance">{profile.bio}</p>
              
              {/* Contact Info */}
              <div className="space-y-3">
                <div className="flex items-center text-gray-600">
                  <Mail className="h-5 w-5 mr-3" />
                  <a href={`mailto:${profile.email}`} className="hover:text-primary-600">
                    {profile.email}
                  </a>
                </div>
                
                {profile.links?.github && (
                  <div className="flex items-center text-gray-600">
                    <Github className="h-5 w-5 mr-3" />
                    <a 
                      href={profile.links.github} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="hover:text-primary-600 flex items-center"
                    >
                      GitHub Profile <ExternalLink className="h-4 w-4 ml-1" />
                    </a>
                  </div>
                )}
                
                {profile.links?.linkedin && (
                  <div className="flex items-center text-gray-600">
                    <Linkedin className="h-5 w-5 mr-3" />
                    <a 
                      href={profile.links.linkedin} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="hover:text-primary-600 flex items-center"
                    >
                      LinkedIn Profile <ExternalLink className="h-4 w-4 ml-1" />
                    </a>
                  </div>
                )}
                
                {profile.links?.portfolio && (
                  <div className="flex items-center text-gray-600">
                    <Globe className="h-5 w-5 mr-3" />
                    <a 
                      href={profile.links.portfolio} 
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

            {/* Quick Stats */}
            <div className="lg:w-64 space-y-4">
              <div className="text-center p-4 bg-gray-50 rounded-lg">
                <div className="text-2xl font-bold text-primary-600">{projects.length}</div>
                <div className="text-sm text-gray-600">Projects</div>
              </div>
              
              <div className="text-center p-4 bg-gray-50 rounded-lg">
                <div className="text-2xl font-bold text-primary-600">{skills.length}</div>
                <div className="text-sm text-gray-600">Skills</div>
              </div>
              
              <div className="text-center p-4 bg-gray-50 rounded-lg">
                <div className="text-2xl font-bold text-primary-600">
                  {profile.workExperience?.length || 0}
                </div>
                <div className="text-sm text-gray-600">Years Experience</div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Featured Projects */}
      {featuredProjects.length > 0 && (
        <div>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-gray-900">Featured Projects</h2>
            <Link to="/projects" className="btn-outline">
              View All Projects
            </Link>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredProjects.map((project) => (
              <div key={project._id} className="card hover:shadow-md transition-shadow">
                <div className="flex items-start justify-between mb-3">
                  <h3 className="text-lg font-semibold text-gray-900">{project.title}</h3>
                  <span className="badge-featured">Featured</span>
                </div>
                
                <p className="text-gray-600 text-sm mb-4 line-clamp-3">
                  {project.description}
                </p>
                
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.skills?.slice(0, 3).map((skill) => (
                    <span key={skill} className="badge-skill">{skill}</span>
                  ))}
                  {project.skills?.length > 3 && (
                    <span className="badge-skill">+{project.skills.length - 3}</span>
                  )}
                </div>
                
                <div className="flex items-center justify-between text-sm text-gray-500">
                  <div className="flex items-center">
                    <Calendar className="h-4 w-4 mr-1" />
                    {new Date(project.startDate).getFullYear()}
                  </div>
                  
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
      )}

      {/* Top Skills */}
      {topSkills.length > 0 && (
        <div>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-gray-900">Top Skills</h2>
            <Link to="/skills" className="btn-outline">
              View All Skills
            </Link>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {topSkills.map((skill) => (
              <div key={skill._id} className="card">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="font-semibold text-gray-900 capitalize">{skill.name}</h3>
                  <span className="text-sm text-gray-500 capitalize">{skill.category}</span>
                </div>
                
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-600 capitalize">{skill.proficiency}</span>
                  <span className="text-primary-600 font-medium">{skill.usageCount} uses</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Quick Actions */}
      <div className="card">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">Quick Actions</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
          <Link 
            to="/search" 
            className="p-4 border border-gray-200 rounded-lg hover:border-primary-300 hover:bg-primary-50 transition-colors text-center"
          >
            <Search className="h-8 w-8 mx-auto mb-2 text-primary-600" />
            <div className="font-medium text-gray-900">Search</div>
            <div className="text-sm text-gray-600">Find projects and skills</div>
          </Link>
          
          <Link 
            to="/projects" 
            className="p-4 border border-gray-200 rounded-lg hover:border-primary-300 hover:bg-primary-50 transition-colors text-center"
          >
            <Briefcase className="h-8 w-8 mx-auto mb-2 text-primary-600" />
            <div className="font-medium text-gray-900">Browse Projects</div>
            <div className="text-sm text-gray-600">View all projects</div>
          </Link>
          
          <Link 
            to="/skills" 
            className="p-4 border border-gray-200 rounded-lg hover:border-primary-300 hover:bg-primary-50 transition-colors text-center"
          >
            <Code className="h-8 w-8 mx-auto mb-2 text-primary-600" />
            <div className="font-medium text-gray-900">Explore Skills</div>
            <div className="text-sm text-gray-600">Browse by category</div>
          </Link>
          
          <Link 
            to="/profile" 
            className="p-4 border border-gray-200 rounded-lg hover:border-primary-300 hover:bg-primary-50 transition-colors text-center"
          >
            <User className="h-8 w-8 mx-auto mb-2 text-primary-600" />
            <div className="font-medium text-gray-900">Full Profile</div>
            <div className="text-sm text-gray-600">Complete details</div>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Home;
