import React, { useEffect, useState } from 'react';
import fallbackProjects from '../data/projects';
import supabase from '../lib/supabase';

const Projects = () => {
  const [projects, setProjects] = useState(supabase ? [] : fallbackProjects);
  const [error, setError] = useState('');
  const [imageIndexes, setImageIndexes] = useState({});

  useEffect(() => {
    if (!supabase) return undefined;

    let active = true;
    supabase
      .from('projects')
      .select('id, title, description, images, site_url, source_url, show_source_link, position')
      .eq('published', true)
      .order('position', { ascending: true })
      .then(({ data, error: queryError }) => {
        if (!active) return;
        if (queryError) {
          setError('Não foi possível carregar os projetos agora.');
          console.error('Falha ao carregar projetos:', queryError);
          return;
        }
        setProjects(data || []);
      });

    return () => {
      active = false;
    };
  }, []);

  const moveImage = (projectId, count, direction) => {
    setImageIndexes((current) => ({
      ...current,
      [projectId]: ((current[projectId] || 0) + direction + count) % count,
    }));
  };

  return (
    <section id="projects" className="page-section">
      <h2 className="section-title">Projetos selecionados</h2>
      {error && <p className="projects-error" role="alert">{error}</p>}
      <div className="projects-grid">
        {projects.map((project) => {
          const images = project.images || [];
          const currentImage = imageIndexes[project.id] || 0;
          return (
            <article key={project.id} className="project-card">
              <div className="project-gallery">
                {images.length > 0 && (
                  <img
                    src={images[currentImage]}
                    alt={`Imagem ${currentImage + 1} do projeto ${project.title || project.name}`}
                    className="project-image"
                  />
                )}
                {images.length > 1 && (
                  <div className="gallery-controls" aria-label="Navegar imagens do projeto">
                    <button type="button" onClick={() => moveImage(project.id, images.length, -1)} aria-label="Imagem anterior">‹</button>
                    <span>{currentImage + 1} / {images.length}</span>
                    <button type="button" onClick={() => moveImage(project.id, images.length, 1)} aria-label="Próxima imagem">›</button>
                  </div>
                )}
              </div>
              <div className="project-body">
                <h3 className="project-title">{project.title || project.name}</h3>
                <p className="project-description">{project.description}</p>
                <div className="project-actions">
                  {project.site_url && (
                    <a href={project.site_url} className="button" target="_blank" rel="noopener noreferrer">Ver site</a>
                  )}
                  {project.show_source_link && project.source_url && (
                    <a href={project.source_url} className="button button-secondary" target="_blank" rel="noopener noreferrer">Ver projeto</a>
                  )}
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
};
export default Projects;
