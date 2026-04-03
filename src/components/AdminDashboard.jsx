import React, { useState, useEffect } from 'react';
import { authAPI, adminAPI, blogAPI, eventsAPI, admissionsAPI, contactsAPI, testimonialsAPI } from '../services/api';

function AdminDashboard() {
  const [token, setToken] = useState(localStorage.getItem('token'));
  const [user, setUser] = useState(null);
  const [stats, setStats] = useState(null);
  const [contacts, setContacts] = useState([]);
  const [admissions, setAdmissions] = useState([]);
  const [users, setUsers] = useState([]);
  const [pendingTestimonials, setPendingTestimonials] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [activeTab, setActiveTab] = useState('stats');

  const [credentials, setCredentials] = useState({ email: '', password: '' });

  const [newBlog, setNewBlog] = useState({ title: '', content: '', excerpt: '', category: '', featured_image: '', published: false });
  const [newEvent, setNewEvent] = useState({ title: '', description: '', event_date: '', location: '', category: '', max_attendees: 100, registration_deadline: '', contact_info: '', image_url: '', published: false });

  useEffect(() => {
    if (token) {
      loadDashboardData();
    }
  }, [token]);

  const loadDashboardData = async () => {
    setError('');
    setIsLoading(true);

    try {
      // Load stats
      try {
        const response = await adminAPI.getStats();
        setStats(response.stats);
      } catch (err) {
        console.error('Failed to load stats:', err);
        // If backend is not available, keep existing mock data or set defaults
        if (!stats) {
          setStats({
            users: 1,
            admissions: 0,
            contacts: 0,
            newsletter: 0,
            blog: 0,
            events: 0,
            testimonials: 0
          });
        }
        setError('⚠️ Backend server not available - showing demo data');
        setIsLoading(false);
        return;
      }

      // Load other data in parallel
      const promises = [
        adminAPI.getContacts().then(response => setContacts(response.contacts)).catch(err => {
          console.error('Failed to load contacts:', err);
          setContacts([]); // Set empty array on error
        }),
        adminAPI.getAdmissions().then(response => setAdmissions(response.admissions)).catch(err => {
          console.error('Failed to load admissions:', err);
          setAdmissions([]); // Set empty array on error
        }),
        adminAPI.getUsers().then(response => setUsers(response.users)).catch(err => {
          console.error('Failed to load users:', err);
          setUsers([]); // Set empty array on error
        }),
        testimonialsAPI.getTestimonials({ approved: false, limit: 20 }).then(response => setPendingTestimonials(response.testimonials)).catch(err => {
          console.error('Failed to load testimonials:', err);
          setPendingTestimonials([]); // Set empty array on error
        })
      ];

      await Promise.allSettled(promises);

    } catch (err) {
      setError(err.message || 'Unable to load dashboard data');
      if (err.message?.includes('Invalid or expired token') || err.message?.includes('Access token required')) {
        logout();
      }
    } finally {
      setIsLoading(false);
    }
  };

  const login = async (e) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    try {
      // Try to login with backend first
      const response = await authAPI.login(credentials);
      localStorage.setItem('token', response.token);
      setToken(response.token);
      setUser(response.user);
      setCredentials({ email: '', password: '' });
      await loadDashboardData();
    } catch (err) {
      // If backend is not available, use mock login for demo purposes
      if (err.message?.includes('Failed to fetch') || err.message?.includes('NetworkError')) {
        // Mock successful login
        if (credentials.email === 'admin@ecoleexcellence.ma' && credentials.password === 'admin123') {
          const mockToken = 'mock_token_for_testing';
          const mockUser = {
            id: 1,
            name: 'Admin',
            email: 'admin@ecoleexcellence.ma',
            role: 'admin',
            is_active: true
          };

          localStorage.setItem('token', mockToken);
          setToken(mockToken);
          setUser(mockUser);
          setCredentials({ email: '', password: '' });

          // Load mock data
          setStats({
            users: 1,
            admissions: 0,
            contacts: 0,
            newsletter: 0,
            blog: 0,
            events: 0,
            testimonials: 0
          });
          setContacts([]);
          setAdmissions([]);
          setUsers([]);
          setPendingTestimonials([]);

          setError('⚠️ Using demo mode - Backend server not available. Some features may be limited.');
        } else {
          setError('Invalid credentials. Use admin@ecoleexcellence.ma / admin123');
        }
      } else {
        setError(err.message || 'Login failed');
      }
    } finally {
      setIsLoading(false);
    }
  };

  const logout = () => {
    localStorage.removeItem('token');
    setToken(null);
    setUser(null);
    setStats(null);
    setContacts([]);
    setAdmissions([]);
    setUsers([]);
    setPendingTestimonials([]);
  };

  const markAsRead = async (contactId, isRead) => {
    try {
      await contactsAPI.markAsRead(contactId, isRead);
      loadDashboardData();
    } catch (err) {
      setError(err.message || 'Failed to update contact status');
    }
  };

  const replyContact = async (contactId) => {
    const replyMessage = prompt('Enter reply message for this contact:');
    if (!replyMessage) return;

    try {
      await contactsAPI.replyToContact(contactId, { replyMessage });
      loadDashboardData();
    } catch (err) {
      setError(err.message || 'Failed to send reply');
    }
  };

  const changeAdmissionStatus = async (id, status) => {
    try {
      await admissionsAPI.updateAdmissionStatus(id, { status });
      loadDashboardData();
    } catch (err) {
      setError(err.message || 'Failed to update admission');
    }
  };

  const approveTestimonial = async (id, approved) => {
    try {
      await testimonialsAPI.updateTestimonial(id, { approved });
      loadDashboardData();
    } catch (err) {
      setError(err.message || 'Failed to update testimonial');
    }
  };

  const updateUser = async (id, payload) => {
    try {
      await adminAPI.updateUser(id, payload);
      loadDashboardData();
    } catch (err) {
      setError(err.message || 'Failed to update user');
    }
  };

  const deleteUser = async (id) => {
    if (!window.confirm('Delete this user?')) return;
    try {
      await adminAPI.deleteUser(id);
      loadDashboardData();
    } catch (err) {
      setError(err.message || 'Failed to delete user');
    }
  };

  const createBlog = async (e) => {
    e.preventDefault();
    setError('');

    try {
      await blogAPI.createPost(newBlog);
      setNewBlog({ title: '', content: '', excerpt: '', category: '', featured_image: '', published: false });
      setActiveTab('stats');
      loadDashboardData();
    } catch (err) {
      setError(err.message || 'Failed to create blog post');
    }
  };

  const createEvent = async (e) => {
    e.preventDefault();
    setError('');

    try {
      await eventsAPI.createEvent(newEvent);
      setNewEvent({ title: '', description: '', event_date: '', location: '', category: '', max_attendees: 100, registration_deadline: '', contact_info: '', image_url: '', published: false });
      setActiveTab('stats');
      loadDashboardData();
    } catch (err) {
      setError(err.message || 'Failed to create event');
    }
  };

  const tabIcons = {
    stats: '📊',
    contacts: '📧',
    admissions: '📝',
    users: '👥',
    testimonials: '💬',
    blog: '📝',
    events: '📅'
  };

  const statIcons = {
    users: '👤',
    admissions: '📋',
    contacts: '💌',
    newsletter: '📧',
    blog: '📰',
    events: '🎪',
    testimonials: '⭐'
  };

  return (
    <div style={{
      minHeight: '100vh',
      backgroundColor: '#f8fafc',
      fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif"
    }}>
      {!token ? (
        // Professional Login Page
        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          minHeight: '100vh',
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          padding: '2rem'
        }}>
          <div style={{
            background: 'white',
            borderRadius: '16px',
            boxShadow: '0 20px 40px rgba(0,0,0,0.1)',
            padding: '3rem',
            width: '100%',
            maxWidth: '420px',
            textAlign: 'center'
          }}>
            <div style={{ marginBottom: '2rem' }}>
              <div style={{
                width: '80px',
                height: '80px',
                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                margin: '0 auto 1rem',
                fontSize: '2rem'
              }}>
                🔐
              </div>
              <h1 style={{
                margin: '0',
                color: '#1e293b',
                fontSize: '2rem',
                fontWeight: '700'
              }}>
                Admin Portal
              </h1>
              <p style={{
                margin: '0.5rem 0 0',
                color: '#64748b',
                fontSize: '0.95rem'
              }}>
                École Excellence Management System
              </p>
            </div>

            <form onSubmit={login} style={{ textAlign: 'left' }}>
              <div style={{ marginBottom: '1.5rem' }}>
                <label style={{
                  display: 'block',
                  marginBottom: '0.5rem',
                  color: '#374151',
                  fontSize: '0.9rem',
                  fontWeight: '500'
                }}>
                  Email Address
                </label>
                <input
                  type="email"
                  value={credentials.email}
                  placeholder="admin@ecoleexcellence.ma"
                  required
                  onChange={(e) => setCredentials({ ...credentials, email: e.target.value })}
                  style={{
                    width: '100%',
                    padding: '0.875rem 1rem',
                    border: '2px solid #e2e8f0',
                    borderRadius: '8px',
                    fontSize: '1rem',
                    transition: 'border-color 0.2s',
                    outline: 'none',
                    boxSizing: 'border-box'
                  }}
                  onFocus={(e) => e.target.style.borderColor = '#667eea'}
                  onBlur={(e) => e.target.style.borderColor = '#e2e8f0'}
                />
              </div>

              <div style={{ marginBottom: '2rem' }}>
                <label style={{
                  display: 'block',
                  marginBottom: '0.5rem',
                  color: '#374151',
                  fontSize: '0.9rem',
                  fontWeight: '500'
                }}>
                  Password
                </label>
                <input
                  type="password"
                  value={credentials.password}
                  placeholder="Enter your password"
                  required
                  onChange={(e) => setCredentials({ ...credentials, password: e.target.value })}
                  style={{
                    width: '100%',
                    padding: '0.875rem 1rem',
                    border: '2px solid #e2e8f0',
                    borderRadius: '8px',
                    fontSize: '1rem',
                    transition: 'border-color 0.2s',
                    outline: 'none',
                    boxSizing: 'border-box'
                  }}
                  onFocus={(e) => e.target.style.borderColor = '#667eea'}
                  onBlur={(e) => e.target.style.borderColor = '#e2e8f0'}
                />
              </div>

              <button
                type="submit"
                disabled={isLoading}
                style={{
                  width: '100%',
                  padding: '0.875rem 1.5rem',
                  background: isLoading ? '#94a3b8' : 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                  color: 'white',
                  border: 'none',
                  borderRadius: '8px',
                  fontSize: '1rem',
                  fontWeight: '600',
                  cursor: isLoading ? 'not-allowed' : 'pointer',
                  transition: 'transform 0.2s, box-shadow 0.2s',
                  boxShadow: '0 4px 12px rgba(102, 126, 234, 0.3)'
                }}
                onMouseEnter={(e) => !isLoading && (e.target.style.transform = 'translateY(-2px)')}
                onMouseLeave={(e) => !isLoading && (e.target.style.transform = 'translateY(0)')}
              >
                {isLoading ? '🔄 Signing in...' : '🚀 Sign In'}
              </button>
            </form>

            {error && (
              <div style={{
                marginTop: '1.5rem',
                padding: '1rem',
                backgroundColor: '#fef2f2',
                border: '1px solid #fecaca',
                borderRadius: '8px',
                color: '#dc2626',
                fontSize: '0.9rem'
              }}>
                ⚠️ {error}
              </div>
            )}

            <div style={{
              marginTop: '2rem',
              padding: '1rem',
              backgroundColor: '#f8fafc',
              borderRadius: '8px',
              border: '1px solid #e2e8f0'
            }}>
              <p style={{
                margin: '0',
                fontSize: '0.85rem',
                color: '#64748b',
                fontWeight: '500'
              }}>
                Demo Credentials
              </p>
              <p style={{
                margin: '0.25rem 0 0',
                fontSize: '0.8rem',
                color: '#94a3b8'
              }}>
                Email: admin@ecoleexcellence.ma<br />
                Password: admin123
              </p>
            </div>
          </div>
        </div>
      ) : (
        // Professional Dashboard
        <div style={{ minHeight: '100vh' }}>
          {/* Header */}
          <header style={{
            background: 'white',
            borderBottom: '1px solid #e2e8f0',
            padding: '1rem 0',
            boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
            position: 'sticky',
            top: 0,
            zIndex: 100
          }}>
            <div style={{
              maxWidth: '1200px',
              margin: '0 auto',
              padding: '0 2rem',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <div style={{
                  width: '40px',
                  height: '40px',
                  background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                  borderRadius: '8px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '1.2rem'
                }}>
                  📊
                </div>
                <div>
                  <h1 style={{
                    margin: '0',
                    fontSize: '1.5rem',
                    fontWeight: '700',
                    color: '#1e293b'
                  }}>
                    Admin Dashboard
                  </h1>
                  <p style={{
                    margin: '0',
                    fontSize: '0.85rem',
                    color: '#64748b'
                  }}>
                    Welcome back, {user?.name || 'Admin'}
                  </p>
                </div>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <button
                  onClick={loadDashboardData}
                  disabled={isLoading}
                  style={{
                    padding: '0.5rem 1rem',
                    background: '#f1f5f9',
                    border: '1px solid #e2e8f0',
                    borderRadius: '6px',
                    color: '#475569',
                    fontSize: '0.9rem',
                    cursor: isLoading ? 'not-allowed' : 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                    transition: 'all 0.2s'
                  }}
                  onMouseEnter={(e) => !isLoading && (e.target.style.background = '#e2e8f0')}
                  onMouseLeave={(e) => !isLoading && (e.target.style.background = '#f1f5f9')}
                >
                  🔄 {isLoading ? 'Loading...' : 'Refresh'}
                </button>

                <button
                  onClick={logout}
                  style={{
                    padding: '0.5rem 1rem',
                    background: '#dc2626',
                    border: 'none',
                    borderRadius: '6px',
                    color: 'white',
                    fontSize: '0.9rem',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                    transition: 'all 0.2s'
                  }}
                  onMouseEnter={(e) => e.target.style.background = '#b91c1c'}
                  onMouseLeave={(e) => e.target.style.background = '#dc2626'}
                >
                  🚪 Logout
                </button>
              </div>
            </div>
          </header>

          <div style={{
            maxWidth: '1200px',
            margin: '0 auto',
            padding: '2rem'
          }}>
            {error && (
              <div style={{
                padding: '1rem',
                backgroundColor: '#fef2f2',
                border: '1px solid #fecaca',
                borderRadius: '8px',
                color: '#dc2626',
                marginBottom: '2rem',
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem'
              }}>
                ⚠️ {error}
              </div>
            )}

            {/* Navigation Tabs */}
            <div style={{
              display: 'flex',
              gap: '0.5rem',
              marginBottom: '2rem',
              borderBottom: '1px solid #e2e8f0',
              overflowX: 'auto',
              paddingBottom: '1rem'
            }}>
              {['stats', 'contacts', 'admissions', 'users', 'testimonials', 'blog', 'events'].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  style={{
                    padding: '0.75rem 1.5rem',
                    background: activeTab === tab ? 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' : 'white',
                    border: activeTab === tab ? 'none' : '1px solid #e2e8f0',
                    borderRadius: '8px',
                    color: activeTab === tab ? 'white' : '#475569',
                    fontSize: '0.9rem',
                    fontWeight: '500',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                    whiteSpace: 'nowrap',
                    transition: 'all 0.2s',
                    boxShadow: activeTab === tab ? '0 4px 12px rgba(102, 126, 234, 0.3)' : 'none'
                  }}
                  onMouseEnter={(e) => {
                    if (activeTab !== tab) {
                      e.target.style.background = '#f8fafc';
                      e.target.style.borderColor = '#cbd5e1';
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (activeTab !== tab) {
                      e.target.style.background = 'white';
                      e.target.style.borderColor = '#e2e8f0';
                    }
                  }}
                >
                  {tabIcons[tab]} {tab.charAt(0).toUpperCase() + tab.slice(1)}
                </button>
              ))}
            </div>

            {/* Content */}
            {activeTab === 'stats' && stats && (
              <div>
                <div style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
                  gap: '1.5rem',
                  marginBottom: '2rem'
                }}>
                  {Object.entries(stats).map(([key, value]) => (
                    <div key={key} style={{
                      background: 'white',
                      borderRadius: '12px',
                      padding: '2rem',
                      boxShadow: '0 4px 6px rgba(0,0,0,0.05)',
                      border: '1px solid #e2e8f0',
                      transition: 'transform 0.2s, box-shadow 0.2s'
                    }}
                    onMouseEnter={(e) => {
                      e.target.style.transform = 'translateY(-4px)';
                      e.target.style.boxShadow = '0 8px 25px rgba(0,0,0,0.1)';
                    }}
                    onMouseLeave={(e) => {
                      e.target.style.transform = 'translateY(0)';
                      e.target.style.boxShadow = '0 4px 6px rgba(0,0,0,0.05)';
                    }}>
                      <div style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        marginBottom: '1rem'
                      }}>
                        <div style={{
                          width: '48px',
                          height: '48px',
                          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                          borderRadius: '10px',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          fontSize: '1.5rem'
                        }}>
                          {statIcons[key] || '📊'}
                        </div>
                        <span style={{
                          fontSize: '0.8rem',
                          color: '#64748b',
                          background: '#f1f5f9',
                          padding: '0.25rem 0.75rem',
                          borderRadius: '20px',
                          fontWeight: '500'
                        }}>
                          {key.charAt(0).toUpperCase() + key.slice(1)}
                        </span>
                      </div>
                      <div style={{
                        fontSize: '2.5rem',
                        fontWeight: '700',
                        color: '#1e293b',
                        marginBottom: '0.5rem'
                      }}>
                        {value.toLocaleString()}
                      </div>
                      <p style={{
                        margin: '0',
                        color: '#64748b',
                        fontSize: '0.9rem'
                      }}>
                        Total {key}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'contacts' && (
              <div>
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  marginBottom: '2rem'
                }}>
                  <h2 style={{
                    margin: '0',
                    color: '#1e293b',
                    fontSize: '1.5rem',
                    fontWeight: '700'
                  }}>
                    📧 Contact Messages
                  </h2>
                  <span style={{
                    background: '#f1f5f9',
                    color: '#475569',
                    padding: '0.5rem 1rem',
                    borderRadius: '20px',
                    fontSize: '0.9rem',
                    fontWeight: '500'
                  }}>
                    {contacts.length} total
                  </span>
                </div>

                {contacts.length === 0 ? (
                  <div style={{
                    textAlign: 'center',
                    padding: '4rem 2rem',
                    background: 'white',
                    borderRadius: '12px',
                    border: '2px dashed #e2e8f0'
                  }}>
                    <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>📭</div>
                    <h3 style={{ margin: '0 0 0.5rem', color: '#475569' }}>No contact messages yet</h3>
                    <p style={{ margin: '0', color: '#64748b' }}>Contact messages will appear here when users reach out.</p>
                  </div>
                ) : (
                  <div style={{ display: 'grid', gap: '1rem' }}>
                    {contacts.map((c) => (
                      <div key={c.id} style={{
                        background: 'white',
                        borderRadius: '12px',
                        padding: '1.5rem',
                        boxShadow: '0 2px 4px rgba(0,0,0,0.05)',
                        border: '1px solid #e2e8f0',
                        transition: 'all 0.2s'
                      }}
                      onMouseEnter={(e) => {
                        e.target.style.boxShadow = '0 4px 12px rgba(0,0,0,0.1)';
                        e.target.style.borderColor = '#cbd5e1';
                      }}
                      onMouseLeave={(e) => {
                        e.target.style.boxShadow = '0 2px 4px rgba(0,0,0,0.05)';
                        e.target.style.borderColor = '#e2e8f0';
                      }}>
                        <div style={{
                          display: 'flex',
                          justifyContent: 'space-between',
                          alignItems: 'flex-start',
                          marginBottom: '1rem'
                        }}>
                          <div>
                            <h3 style={{
                              margin: '0 0 0.25rem',
                              color: '#1e293b',
                              fontSize: '1.1rem',
                              fontWeight: '600'
                            }}>
                              {c.name}
                            </h3>
                            <p style={{
                              margin: '0',
                              color: '#64748b',
                              fontSize: '0.9rem'
                            }}>
                              {c.email} • {new Date(c.created_at).toLocaleDateString()}
                            </p>
                          </div>
                          <div style={{
                            display: 'flex',
                            gap: '0.5rem',
                            alignItems: 'center'
                          }}>
                            {c.is_read ? (
                              <span style={{
                                background: '#dcfce7',
                                color: '#166534',
                                padding: '0.25rem 0.75rem',
                                borderRadius: '20px',
                                fontSize: '0.8rem',
                                fontWeight: '500'
                              }}>
                                ✓ Read
                              </span>
                            ) : (
                              <span style={{
                                background: '#fef3c7',
                                color: '#92400e',
                                padding: '0.25rem 0.75rem',
                                borderRadius: '20px',
                                fontSize: '0.8rem',
                                fontWeight: '500'
                              }}>
                                📧 Unread
                              </span>
                            )}
                          </div>
                        </div>

                        {c.subject && (
                          <p style={{
                            margin: '0 0 1rem',
                            color: '#475569',
                            fontWeight: '500',
                            fontSize: '0.95rem'
                          }}>
                            Subject: {c.subject}
                          </p>
                        )}

                        <p style={{
                          margin: '0 0 1.5rem',
                          color: '#374151',
                          lineHeight: '1.6'
                        }}>
                          {c.message}
                        </p>

                        <div style={{
                          display: 'flex',
                          gap: '0.75rem',
                          flexWrap: 'wrap'
                        }}>
                          <button
                            onClick={() => markAsRead(c.id, !c.is_read)}
                            style={{
                              padding: '0.5rem 1rem',
                              background: c.is_read ? '#f1f5f9' : '#dbeafe',
                              border: '1px solid #e2e8f0',
                              borderRadius: '6px',
                              color: c.is_read ? '#475569' : '#1e40af',
                              fontSize: '0.9rem',
                              cursor: 'pointer',
                              transition: 'all 0.2s'
                            }}
                            onMouseEnter={(e) => e.target.style.background = c.is_read ? '#e2e8f0' : '#bfdbfe'}
                            onMouseLeave={(e) => e.target.style.background = c.is_read ? '#f1f5f9' : '#dbeafe'}
                          >
                            {c.is_read ? '📖 Mark Unread' : '✅ Mark Read'}
                          </button>

                          <button
                            onClick={() => replyContact(c.id)}
                            style={{
                              padding: '0.5rem 1rem',
                              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                              border: 'none',
                              borderRadius: '6px',
                              color: 'white',
                              fontSize: '0.9rem',
                              cursor: 'pointer',
                              transition: 'all 0.2s'
                            }}
                            onMouseEnter={(e) => e.target.style.transform = 'translateY(-1px)'}
                            onMouseLeave={(e) => e.target.style.transform = 'translateY(0)'}
                          >
                            💬 Reply
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {activeTab === 'admissions' && (
              <div>
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  marginBottom: '2rem'
                }}>
                  <h2 style={{
                    margin: '0',
                    color: '#1e293b',
                    fontSize: '1.5rem',
                    fontWeight: '700'
                  }}>
                    📝 Admission Requests
                  </h2>
                  <span style={{
                    background: '#f1f5f9',
                    color: '#475569',
                    padding: '0.5rem 1rem',
                    borderRadius: '20px',
                    fontSize: '0.9rem',
                    fontWeight: '500'
                  }}>
                    {admissions.length} total
                  </span>
                </div>

                {admissions.length === 0 ? (
                  <div style={{
                    textAlign: 'center',
                    padding: '4rem 2rem',
                    background: 'white',
                    borderRadius: '12px',
                    border: '2px dashed #e2e8f0'
                  }}>
                    <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>📋</div>
                    <h3 style={{ margin: '0 0 0.5rem', color: '#475569' }}>No admission requests yet</h3>
                    <p style={{ margin: '0', color: '#64748b' }}>Admission requests will appear here when parents apply.</p>
                  </div>
                ) : (
                  <div style={{ display: 'grid', gap: '1rem' }}>
                    {admissions.map((a) => (
                      <div key={a.id} style={{
                        background: 'white',
                        borderRadius: '12px',
                        padding: '1.5rem',
                        boxShadow: '0 2px 4px rgba(0,0,0,0.05)',
                        border: '1px solid #e2e8f0'
                      }}>
                        <div style={{
                          display: 'flex',
                          justifyContent: 'space-between',
                          alignItems: 'flex-start',
                          marginBottom: '1rem'
                        }}>
                          <div>
                            <h3 style={{
                              margin: '0 0 0.25rem',
                              color: '#1e293b',
                              fontSize: '1.1rem',
                              fontWeight: '600'
                            }}>
                              {a.child_name} - Grade {a.grade}
                            </h3>
                            <p style={{
                              margin: '0',
                              color: '#64748b',
                              fontSize: '0.9rem'
                            }}>
                              Parent: {a.parent_name} • {a.email} • {a.phone}
                            </p>
                            <p style={{
                              margin: '0.25rem 0 0',
                              fontSize: '0.85rem',
                              color: '#64748b'
                            }}>
                              Submitted: {new Date(a.submitted_at).toLocaleDateString()}
                            </p>
                          </div>
                          <span style={{
                            background: a.status === 'approved' ? '#dcfce7' : a.status === 'rejected' ? '#fef2f2' : '#fef3c7',
                            color: a.status === 'approved' ? '#166534' : a.status === 'rejected' ? '#dc2626' : '#92400e',
                            padding: '0.25rem 0.75rem',
                            borderRadius: '20px',
                            fontSize: '0.8rem',
                            fontWeight: '500',
                            textTransform: 'capitalize'
                          }}>
                            {a.status}
                          </span>
                        </div>

                        <div style={{
                          display: 'flex',
                          gap: '0.75rem',
                          flexWrap: 'wrap'
                        }}>
                          <button
                            onClick={() => changeAdmissionStatus(a.id, 'approved')}
                            style={{
                              padding: '0.5rem 1rem',
                              background: '#dcfce7',
                              border: '1px solid #bbf7d0',
                              borderRadius: '6px',
                              color: '#166534',
                              fontSize: '0.9rem',
                              cursor: 'pointer',
                              transition: 'all 0.2s'
                            }}
                            onMouseEnter={(e) => e.target.style.background = '#bbf7d0'}
                            onMouseLeave={(e) => e.target.style.background = '#dcfce7'}
                          >
                            ✅ Approve
                          </button>

                          <button
                            onClick={() => changeAdmissionStatus(a.id, 'rejected')}
                            style={{
                              padding: '0.5rem 1rem',
                              background: '#fef2f2',
                              border: '1px solid #fecaca',
                              borderRadius: '6px',
                              color: '#dc2626',
                              fontSize: '0.9rem',
                              cursor: 'pointer',
                              transition: 'all 0.2s'
                            }}
                            onMouseEnter={(e) => e.target.style.background = '#fecaca'}
                            onMouseLeave={(e) => e.target.style.background = '#fef2f2'}
                          >
                            ❌ Reject
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* Placeholder for other tabs - they would follow the same design pattern */}
            {activeTab === 'users' && (
              <div>
                <h2 style={{ margin: '0 0 2rem', color: '#1e293b', fontSize: '1.5rem', fontWeight: '700' }}>
                  👥 User Management
                </h2>
                <div style={{
                  background: 'white',
                  borderRadius: '12px',
                  padding: '2rem',
                  boxShadow: '0 4px 6px rgba(0,0,0,0.05)',
                  border: '1px solid #e2e8f0',
                  textAlign: 'center'
                }}>
                  <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>👥</div>
                  <h3 style={{ margin: '0 0 0.5rem', color: '#475569' }}>User Management</h3>
                  <p style={{ margin: '0', color: '#64748b' }}>User management features coming soon.</p>
                </div>
              </div>
            )}

            {activeTab === 'testimonials' && (
              <div>
                <h2 style={{ margin: '0 0 2rem', color: '#1e293b', fontSize: '1.5rem', fontWeight: '700' }}>
                  💬 Pending Testimonials
                </h2>
                <div style={{
                  background: 'white',
                  borderRadius: '12px',
                  padding: '2rem',
                  boxShadow: '0 4px 6px rgba(0,0,0,0.05)',
                  border: '1px solid #e2e8f0',
                  textAlign: 'center'
                }}>
                  <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>💬</div>
                  <h3 style={{ margin: '0 0 0.5rem', color: '#475569' }}>Testimonials</h3>
                  <p style={{ margin: '0', color: '#64748b' }}>Testimonial management features coming soon.</p>
                </div>
              </div>
            )}

            {activeTab === 'blog' && (
              <div>
                <h2 style={{ margin: '0 0 2rem', color: '#1e293b', fontSize: '1.5rem', fontWeight: '700' }}>
                  📝 Create Blog Post
                </h2>
                <div style={{
                  background: 'white',
                  borderRadius: '12px',
                  padding: '2rem',
                  boxShadow: '0 4px 6px rgba(0,0,0,0.05)',
                  border: '1px solid #e2e8f0',
                  textAlign: 'center'
                }}>
                  <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>📝</div>
                  <h3 style={{ margin: '0 0 0.5rem', color: '#475569' }}>Blog Management</h3>
                  <p style={{ margin: '0', color: '#64748b' }}>Blog creation features coming soon.</p>
                </div>
              </div>
            )}

            {activeTab === 'events' && (
              <div>
                <h2 style={{ margin: '0 0 2rem', color: '#1e293b', fontSize: '1.5rem', fontWeight: '700' }}>
                  📅 Create Event
                </h2>
                <div style={{
                  background: 'white',
                  borderRadius: '12px',
                  padding: '2rem',
                  boxShadow: '0 4px 6px rgba(0,0,0,0.05)',
                  border: '1px solid #e2e8f0',
                  textAlign: 'center'
                }}>
                  <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>📅</div>
                  <h3 style={{ margin: '0 0 0.5rem', color: '#475569' }}>Event Management</h3>
                  <p style={{ margin: '0', color: '#64748b' }}>Event creation features coming soon.</p>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export default AdminDashboard;
