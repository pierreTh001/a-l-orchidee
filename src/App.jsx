import { useState } from 'react'

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [formData, setFormData] = useState({ name: '', email: '', message: '' })
  const [formSent, setFormSent] = useState(false)

  const colors = {
    primary: '#9B59B6',
    primaryDark: '#7D3C98',
    accent: '#F8E71C',
    cream: '#FDF6E3',
    brown: '#5D4037',
    white: '#FFFFFF',
    text: '#3E2723',
    textLight: '#6D4C41'
  }

  const services = [
    {
      icon: '💐',
      title: 'Bouquets et compositions florales',
      description: 'Créations uniques et personnalisées pour toutes vos occasions'
    },
    {
      icon: '🌸',
      title: 'Plantes et fleurs de saison',
      description: 'Une sélection fraîche renouvelée au fil des saisons'
    },
    {
      icon: '🚚',
      title: 'Livraison à domicile',
      description: 'Vos fleurs livrées avec soin à Buchy et environs'
    },
    {
      icon: '🎊',
      title: 'Créations pour événements',
      description: 'Mariages, anniversaires, cérémonies... nous sublimes vos moments'
    }
  ]

  const handleSubmit = (e) => {
    e.preventDefault()
    setFormSent(true)
    setTimeout(() => setFormSent(false), 3000)
    setFormData({ name: '', email: '', message: '' })
  }

  return (
    <>
      <style>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        
        @keyframes float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
        }
        
        @keyframes pulse {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.05); }
        }
        
        @keyframes slideIn {
          from {
            opacity: 0;
            transform: translateX(-20px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
        
        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }
        
        html {
          scroll-behavior: smooth;
        }
        
        body {
          font-family: 'Georgia', serif;
        }
        
        .animate-fadeInUp {
          animation: fadeInUp 0.8s ease-out forwards;
        }
        
        .animate-fadeIn {
          animation: fadeIn 1s ease-out forwards;
        }
        
        .animate-float {
          animation: float 3s ease-in-out infinite;
        }
        
        .animate-slideIn {
          animation: slideIn 0.6s ease-out forwards;
        }
        
        .service-card:hover {
          transform: translateY(-8px);
          box-shadow: 0 15px 40px rgba(155, 89, 182, 0.2);
        }
        
        .btn-primary:hover {
          transform: scale(1.05);
          box-shadow: 0 8px 25px rgba(155, 89, 182, 0.4);
        }
        
        @media (max-width: 768px) {
          .hero-title {
            font-size: 2.5rem !important;
          }
          .hero-tagline {
            font-size: 1.2rem !important;
          }
          .nav-links {
            display: none !important;
          }
          .mobile-menu-btn {
            display: flex !important;
          }
          .services-grid {
            grid-template-columns: 1fr !important;
          }
          .about-content {
            flex-direction: column !important;
          }
          .about-image {
            width: 100% !important;
            height: 300px !important;
          }
          .about-text {
            padding: 2rem !important;
          }
          .contact-container {
            flex-direction: column !important;
          }
          .contact-info, .contact-form {
            width: 100% !important;
          }
          .footer-content {
            flex-direction: column !important;
            text-align: center !important;
            gap: 1.5rem !important;
          }
        }
        
        @media (max-width: 480px) {
          .hero-title {
            font-size: 2rem !important;
          }
          .section-title {
            font-size: 2rem !important;
          }
        }
      `}</style>

      <div style={{ 
        minHeight: '100vh', 
        backgroundColor: colors.cream,
        color: colors.text,
        fontFamily: "'Georgia', serif"
      }}>
        
        {/* Navigation */}
        <nav style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          backgroundColor: 'rgba(253, 246, 227, 0.95)',
          backdropFilter: 'blur(10px)',
          zIndex: 1000,
          padding: '1rem 2rem',
          boxShadow: '0 2px 20px rgba(0,0,0,0.1)',
          animation: 'fadeIn 0.5s ease-out'
        }}>
          <div style={{
            maxWidth: '1200px',
            margin: '0 auto',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center'
          }}>
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem'
            }}>
              <span style={{ fontSize: '2rem' }}>🌺</span>
              <span style={{
                fontSize: '1.5rem',
                fontWeight: 'bold',
                color: colors.primary,
                fontStyle: 'italic'
              }}>A l'Orchidée</span>
            </div>
            
            <div className="nav-links" style={{
              display: 'flex',
              gap: '2rem'
            }}>
              {['Accueil', 'Services', 'À propos', 'Contact'].map((item) => (
                <a
                  key={item}
                  href={`#${item.toLowerCase().replace('à ', '')}`}
                  style={{
                    color: colors.text,
                    textDecoration: 'none',
                    fontSize: '1rem',
                    transition: 'color 0.3s',
                    position: 'relative'
                  }}
                  onMouseEnter={(e) => e.target.style.color = colors.primary}
                  onMouseLeave={(e) => e.target.style.color = colors.text}
                >
                  {item}
                </a>
              ))}
            </div>

            <button
              className="mobile-menu-btn"
              onClick={() => setMenuOpen(!menuOpen)}
              style={{
                display: 'none',
                flexDirection: 'column',
                gap: '5px',
                background: 'none',
                border: 'none',
                cursor: 'pointer',
                padding: '5px'
              }}
            >
              {[1, 2, 3].map((i) => (
                <span key={i} style={{
                  width: '25px',
                  height: '3px',
                  backgroundColor: colors.primary,
                  borderRadius: '2px',
                  transition: 'all 0.3s'
                }} />
              ))}
            </button>
          </div>

          {/* Mobile Menu */}
          {menuOpen && (
            <div style={{
              position: 'absolute',
              top: '100%',
              left: 0,
              right: 0,
              backgroundColor: colors.cream,
              padding: '1rem',
              boxShadow: '0 5px 20px rgba(0,0,0,0.1)',
              animation: 'fadeInUp 0.3s ease-out'
            }}>
              {['Accueil', 'Services', 'À propos', 'Contact'].map((item, index) => (
                <a
                  key={item}
                  href={`#${item.toLowerCase().replace('à ', '')}`}
                  onClick={() => setMenuOpen(false)}
                  style={{
                    display: 'block',
                    padding: '1rem',
                    color: colors.text,
                    textDecoration: 'none',
                    borderBottom: `1px solid ${colors.primary}20`,
                    animation: `slideIn 0.3s ease-out ${index * 0.1}s forwards`,
                    opacity: 0
                  }}
                >
                  {item}
                </a>
              ))}
            </div>
          )}
        </nav>

        {/* Hero Section */}
        <section id="accueil" style={{
          minHeight: '100vh',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          background: `linear-gradient(135deg, ${colors.primary}15 0%, ${colors.cream} 50%, ${colors.accent}20 100%)`,
          position: 'relative',
          overflow: 'hidden',
          paddingTop: '80px'
        }}>
          {/* Decorative elements */}
          <div style={{
            position: 'absolute',
            top: '10%',
            left: '5%',
            fontSize: '4rem',
            opacity: 0.3,
            animation: 'float 4s ease-in-out infinite'
          }}>🌷</div>
          <div style={{
            position: 'absolute',
            top: '20%',
            right: '10%',
            fontSize: '3rem',
            opacity: 0.3,
            animation: 'float 5s ease-in-out infinite 1s'
          }}>🌹</div>
          <div style={{
            position: 'absolute',
            bottom: '15%',
            left: '15%',
            fontSize: '3.5rem',
            opacity: 0.3,
            animation: 'float 4.5s ease-in-out infinite 0.5s'
          }}>🌻</div>
          <div style={{
            position: 'absolute',
            bottom: '25%',
            right: '5%',
            fontSize: '2.5rem',
            opacity: 0.3,
            animation: 'float 3.5s ease-in-out infinite 1.5s'
          }}>🌸</div>

          <div style={{
            textAlign: 'center',
            padding: '2rem',
            maxWidth: '800px',
            zIndex: 1
          }}>
            <div className="animate-float" style={{
              fontSize: '5rem',
              marginBottom: '1rem'
            }}>🌺</div>
            
            <h1 className="hero-title animate-fadeInUp" style={{
              fontSize: '4rem',
              color: colors.primary,
              marginBottom: '1rem',
              fontStyle: 'italic',
              textShadow: '2px 2px 4px rgba(0,0,0,0.1)'
            }}>
              A l'Orchidée
            </h1>
            
            <p className="hero-tagline" style={{
              fontSize: '1.5rem',
              color: colors.textLight,
              marginBottom: '0.5rem',
              fontStyle: 'italic',
              animation: 'fadeInUp 0.8s ease-out 0.2s forwards',
              opacity: 0
            }}>
              L'émotion en fleurs, livrée avec passion
            </p>
            
            <p style={{
              fontSize: '1.1rem',
              color: colors.textLight,
              marginBottom: '2rem',
              animation: 'fadeInUp 0.8s ease-out 0.4s forwards',
              opacity: 0
            }}>
              Fleuriste artisanal à Buchy depuis des années
            </p>

            <div style={{
              display: 'flex',
              gap: '1rem',
              justifyContent: 'center',
              flexWrap: 'wrap',
              animation: 'fadeInUp 0.8s ease-out 0.6s forwards',
              opacity: 0
            }}>
              <a
                href="#contact"
                className="btn-primary"
                style={{
                  backgroundColor: colors.primary,
                  color: colors.white,
                  padding: '1rem 2.5rem',
                  borderRadius: '50px',
                  textDecoration: 'none',
                  fontSize: '1.1rem',
                  transition: 'all 0.3s',
                  display: 'inline-block',
                  border: `3px solid ${colors.primary}`
                }}
              >
                Nous contacter
              </a>
              <a
                href="#services"
                style={{
                  backgroundColor: 'transparent',
                  color: colors.primary,
                  padding: '1rem 2.5rem',
                  borderRadius: '50px',
                  textDecoration: 'none',
                  fontSize: '1.1rem',
                  transition: 'all 0.3s',
                  display: 'inline-block',
                  border: `3px solid ${colors.primary}`
                }}
                onMouseEnter={(e) => {
                  e.target.style.backgroundColor = colors.primary
                  e.target.style.color = colors.white
                }}
                onMouseLeave={(e) => {
                  e.target.style.backgroundColor = 'transparent'
                  e.target.style.color = colors.primary
                }}
              >
                Nos services
              </a>
            </div>

            {/* Rating badge */}
            <div style={{
              marginTop: '3rem',
              padding: '1rem 2rem',
              backgroundColor: colors.white,
              borderRadius: '15px',
              display: 'inline-block',
              boxShadow: '0 5px 20px rgba(0,0,0,0.1)',
              animation: 'fadeInUp 0.8s ease-out 0.8s forwards',
              opacity: 0
            }}>
              <span style={{ color: colors.accent, fontSize: '1.2rem' }}>★★★★</span>
              <span style={{ color: '#ccc', fontSize: '1.2rem' }}>☆</span>
              <span style={{ marginLeft: '0.5rem', color: colors.textLight }}>3.7/5 - Avis clients</span>
            </div>
          </div>
        </section>

        {/* Services Section */}
        <section id="services" style={{
          padding: '6rem 2rem',
          backgroundColor: colors.white
        }}>
          <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
            <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
              <span style={{ fontSize: '3rem' }}>✿</span>
              <h2 className="section-title" style={{
                fontSize: '2.8rem',
                color: colors.primary,
                marginTop: '1rem',
                fontStyle: 'italic'
              }}>
                Nos Services
              </h2>
              <div style={{
                width: '80px',
                height: '4px',
                backgroundColor: colors.accent,
                margin: '1rem auto',
                borderRadius: '2px'
              }} />
              <p style={{
                color: colors.textLight,
                fontSize: '1.2rem',
                maxWidth: '600px',
                margin: '0 auto'
              }}>
                Un savoir-faire artisanal au service de vos émotions
              </p>
            </div>

            <div className="services-grid" style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(2, 1fr)',
              gap: '2rem'
            }}>
              {services.map((service, index) => (
                <div
                  key={index}
                  className="service-card"
                  style={{
                    backgroundColor: colors.cream,
                    padding: '2.5rem',
                    borderRadius: '20px',
                    textAlign: 'center',
                    transition: 'all 0.4s ease',
                    border: `2px solid ${colors.primary}20`,
                    cursor: 'pointer',
                    animation: `fadeInUp 0.6s ease-out ${index * 0.15}s forwards`,
                    opacity: 0
                  }}
                >
                  <div style={{
                    fontSize: '4rem',
                    marginBottom: '1.5rem'
                  }}>{service.icon}</div>
                  <h3 style={{
                    color: colors.primary,
                    fontSize: '1.4rem',
                    marginBottom: '1rem',
                    fontStyle: 'italic'
                  }}>{service.title}</h3>
                  <p style={{
                    color: colors.textLight,
                    lineHeight: '1.6'
                  }}>{service.description}</p>
                </div>
              ))}
            </div>

            {/* Price info */}
            <div style={{
              marginTop: '3rem',
              textAlign: 'center',
              padding: '2rem',
              backgroundColor: `${colors.accent}30`,
              borderRadius: '15px',
              border: `2px dashed ${colors.primary}40`
            }}>
              <p style={{ color: colors.text, fontSize: '1.1rem' }}>
                🌿 Bouquets à partir de <strong style={{ color: colors.primary }}>29€</strong> • 
                Livraison via FloraJet et 123Fleurs
              </p>
            </div>
          </div>
        </section>

        {/* About Section */}
        <section id="propos" style={{
          padding: '6rem 2rem',
          backgroundColor: colors.cream
        }}>
          <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
            <div className="about-content" style={{
              display: 'flex',
              gap: '3rem',
              alignItems: 'center'
            }}>
              <div className="about-image" style={{
                width: '45%',
                height: '500px',
                borderRadius: '30px',
                background: `linear-gradient(135deg, ${colors.primary}30, ${colors.accent}30)`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexDirection: 'column',
                position: 'relative',
                overflow: 'hidden'
              }}>
                <div style={{
                  fontSize: '8rem',
                  marginBottom: '1rem'
                }}>🏵️</div>
                <div style={{
                  position: 'absolute',
                  top: '10%',
                  left: '10%',
                  fontSize: '2rem',
                  opacity: 0.5
                }}>🌼</div>
                <div style={{
                  position: 'absolute',
                  bottom: '15%',
                  right: '15%',
                  fontSize: '2.5rem',
                  opacity: 0.5
                }}>🌺</div>
                <div style={{
                  position: 'absolute',
                  top: '30%',
                  right: '10%',
                  fontSize: '1.8rem',
                  opacity: 0.5
                }}>🌿</div>
                <p style={{
                  color: colors.primary,
                  fontSize: '1.5rem',
                  fontStyle: 'italic',
                  textAlign: 'center',
                  padding: '0 2rem'
                }}>
                  L'art floral avec passion
                </p>
              </div>

              <div className="about-text" style={{
                flex: 1,
                padding: '2rem'
              }}>
                <span style={{ fontSize: '2.5rem' }}>🌷</span>
                <h2 style={{
                  fontSize: '2.5rem',
                  color: colors.primary,
                  marginBottom: '1.5rem',
                  fontStyle: 'italic'
                }}>
                  Notre Histoire
                </h2>
                <div style={{
                  width: '60px',
                  height: '4px',
                  backgroundColor: colors.accent,
                  marginBottom: '2rem',
                  borderRadius: '2px'
                }} />
                
                <p style={{
                  color: colors.textLight,
                  lineHeight: '1.8',
                  marginBottom: '1.5rem',
                  fontSize: '1.1rem'
                }}>
                  <strong style={{ color: colors.primary }}>A l'Orchidée</strong> est un fleuriste artisanal 
                  niché au cœur de <strong>Buchy</strong>, en Seine-Maritime. Notre passion pour les fleurs 
                  nous anime chaque jour pour créer des compositions uniques qui transmettent vos émotions.
                </p>
                
                <p style={{
                  color: colors.textLight,
                  lineHeight: '1.8',
                  marginBottom: '1.5rem',
                  fontSize: '1.1rem'
                }}>
                  Spécialisés dans le commerce de détail de fleurs et plantes, nous sélectionnons avec soin 
                  chaque fleur pour vous offrir fraîcheur et qualité. Des bouquets romantiques aux créations 
                  événementielles, nous mettons notre savoir-faire artisanal à votre service.
                </p>

                <div style={{
                  display: 'flex',
                  gap: '2rem',
                  marginTop: '2rem',
                  flexWrap: 'wrap'
                }}>
                  {[
                    { icon: '🎨', text: 'Créations uniques' },
                    { icon: '🌿', text: 'Fleurs fraîches' },
                    { icon: '💝', text: 'Service personnalisé' }
                  ].map((item, index) => (
                    <div key={index} style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.5rem'
                    }}>
                      <span style={{ fontSize: '1.5rem' }}>{item.icon}</span>
                      <span style={{ color: colors.text }}>{item.text}</span>
                    </div>
                  ))}
                </div>

                {/* Point relais badge */}
                <div style={{
                  marginTop: '2rem',
                  padding: '1rem 1.5rem',
                  backgroundColor: colors.white,
                  borderRadius: '10px',
                  display: 'inline-block',
                  border: `2px solid ${colors.primary}30`
                }}>
                  <span style={{ fontSize: '1.3rem', marginRight: '0.5rem' }}>📦</span>
                  <span style={{ color: colors.textLight }}>Également point relais pour vos colis</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" style={{
          padding: '6rem 2rem',
          backgroundColor: colors.white
        }}>
          <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
            <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
              <span style={{ fontSize: '3rem' }}>💌</span>
              <h2 style={{
                fontSize: '2.8rem',
                color: colors.primary,
                marginTop: '1rem',
                fontStyle: 'italic'
              }}>
                Contactez-nous
              </h2>
              <div style={{
                width: '80px',
                height: '4px',
                backgroundColor: colors.accent,
                margin: '1rem auto',
                borderRadius: '2px'
              }} />
              <p style={{
                color: colors.textLight,
                fontSize: '1.2rem'
              }}>
                Nous serions ravis de créer votre prochain bouquet
              </p>
            </div>

            <div className="contact-container" style={{
              display: 'flex',
              gap: '3rem'
            }}>
              {/* Contact Info */}
              <div className="contact-info" style={{
                width: '40%',
                backgroundColor: colors.primary,
                borderRadius: '25px',
                padding: '3rem',
                color: colors.white
              }}>
                <h3 style={{
                  fontSize: '1.8rem',
                  marginBottom: '2rem',
                  fontStyle: 'italic'
                }}>
                  Nos Coordonnées
                </h3>

                {[
                  { icon: '📍', label: 'Adresse', value: 'Buchy, 76750\nSeine-Maritime, France' },
                  { icon: '📞', label: 'Téléphone', value: '02 35 XX XX XX' },
                  { icon: '✉️', label: 'Email', value: "contact@a-l'orchidee.fr" }
                ].map((item, index) => (
                  <div key={index} style={{
                    display: 'flex',
                    alignItems: 'flex-start',
                    gap: '1rem',
                    marginBottom: '1.5rem'
                  }}>
                    <span style={{
                      fontSize: '1.5rem',
                      backgroundColor: 'rgba(255,255,255,0.2)',
                      padding: '0.8rem',
                      borderRadius: '50%'
                    }}>{item.icon}</span>
                    <div>
                      <p style={{
                        fontSize: '0.9rem',
                        opacity: 0.8,
                        marginBottom: '0.3rem'
                      }}>{item.label}</p>
                      <p style={{
                        fontSize: '1.1rem',
                        whiteSpace: 'pre-line'
                      }}>{item.value}</p>
                    </div>
                  </div>
                ))}

                <div style={{
                  marginTop: '3rem',
                  padding: '1.5rem',
                  backgroundColor: 'rgba(255,255,255,0.15)',
                  borderRadius: '15px'
                }}>
                  <p style={{ fontSize: '0.95rem', lineHeight: '1.6' }}>
                    🚗 <strong>Livraison disponible</strong> via FloraJet et 123Fleurs 
                    à Buchy et dans les environs
                  </p>
                </div>
              </div>

              {/* Contact Form */}
              <div className="contact-form" style={{
                flex: 1,
                backgroundColor: colors.cream,
                borderRadius: '25px',
                padding: '3rem'
              }}>
                <h3 style={{
                  fontSize: '1.8rem',
                  color: colors.primary,
                  marginBottom: '2rem',
                  fontStyle: 'italic'
                }}>
                  Envoyez-nous un message
                </h3>

                {formSent && (
                  <div style={{
                    backgroundColor: '#4CAF50',
                    color: colors.white,
                    padding: '1rem',
                    borderRadius: '10px',
                    marginBottom: '1.5rem',
                    textAlign: 'center',
                    animation: 'fadeInUp 0.3s ease-out'
                  }}>
                    ✓ Message envoyé avec succès !
                  </div>
                )}

                <form onSubmit={handleSubmit}>
                  {[
                    { name: 'name', label: 'Votre nom', type: 'text', placeholder: 'Jean Dupont' },
                    { name: 'email', label: 'Votre email', type: 'email', placeholder: 'jean@exemple.fr' }
                  ].map((field) => (
                    <div key={field.name} style={{ marginBottom: '1.5rem' }}>
                      <label style={{
                        display: 'block',
                        marginBottom: '0.5rem',
                        color: colors.text,
                        fontWeight: 'bold'
                      }}>
                        {field.label}
                      </label>
                      <input
                        type={field.type}
                        placeholder={field.placeholder}
                        required
                        value={formData[field.name]}
                        onChange={(e) => setFormData({ ...formData, [field.name]: e.target.value })}
                        style={{
                          width: '100%',
                          padding: '1rem',
                          borderRadius: '10px',
                          border: `2px solid ${colors.primary}30`,
                          fontSize: '1rem',
                          backgroundColor: colors.white,
                          transition: 'border-color 0.3s',
                          outline: 'none'
                        }}
                        onFocus={(e) => e.target.style.borderColor = colors.primary}
                        onBlur={(e) => e.target.style.borderColor = `${colors.primary}30`}
                      />
                    </div>
                  ))}

                  <div style={{ marginBottom: '1.5rem' }}>
                    <label style={{
                      display: 'block',
                      marginBottom: '0.5rem',
                      color: colors.text,
                      fontWeight: 'bold'
                    }}>
                      Votre message
                    </label>
                    <textarea
                      placeholder="Décrivez votre demande... (type de bouquet, occasion, date souhaitée...)"
                      required
                      rows={5}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      style={{
                        width: '100%',
                        padding: '1rem',
                        borderRadius: '10px',
                        border: `2px solid ${colors.primary}30`,
                        fontSize: '1rem',
                        backgroundColor: colors.white,
                        resize: 'vertical',
                        fontFamily: 'inherit',
                        outline: 'none'
                      }}
                      onFocus={(e) => e.target.style.borderColor = colors.primary}
                      onBlur={(e) => e.target.style.borderColor = `${colors.primary}30`}
                    />
                  </div>

                  <button
                    type="submit"
                    className="btn-primary"
                    style={{
                      width: '100%',
                      padding: '1.2rem',
                      backgroundColor: colors.primary,
                      color: colors.white,
                      border: 'none',
                      borderRadius: '50px',
                      fontSize: '1.1rem',
                      cursor: 'pointer',
                      transition: 'all 0.3s',
                      fontFamily: 'inherit'
                    }}
                  >
                    Envoyer le message 💐
                  </button>
                </form>
              </div>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer style={{
          backgroundColor: colors.brown,
          color: colors.white,
          padding: '3rem 2rem'
        }}>
          <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
            <div className="footer-content" style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: '2rem'
            }}>
              <div>
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  marginBottom: '0.5rem'
                }}>
                  <span style={{ fontSize: '1.5rem' }}>🌺</span>
                  <span style={{
                    fontSize: '1.3rem',
                    fontStyle: 'italic'
                  }}>A l'Orchidée</span>
                </div>
                <p style={{ opacity: 0.8, fontSize: '0.9rem' }}>
                  Fleuriste artisanal à Buchy
                </p>
              </div>

              <div style={{ textAlign: 'center' }}>
                <p style={{ opacity: 0.8, fontSize: '0.9rem' }}>
                  L'émotion en fleurs, livrée avec passion
                </p>
              </div>

              <div style={{ textAlign: 'right' }}>
                <p style={{ opacity: 0.8, fontSize: '0.9rem' }}>
                  © 2024 A l'Orchidée
                </p>
                <p style={{ opacity: 0.6, fontSize: '0.8rem', marginTop: '0.3rem' }}>
                  Tous droits réservés
                </p>
              </div>
            </div>

            <div style={{
              marginTop: '2rem',
              paddingTop: '2rem',
              borderTop: '1px solid rgba(255,255,255,0.2)',
              textAlign: 'center'
            }}>
              <p style={{ opacity: 0.6, fontSize: '0.85rem' }}>
                🌿 Fait avec amour à Buchy, Seine-Maritime 🌿
              </p>
            </div>
          </div>
        </footer>
      </div>
    </>
  )
}