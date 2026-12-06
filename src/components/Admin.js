import React, { useEffect, useState } from 'react';
import supabase from '../lib/supabase';

const emptyProject = {
  title: '',
  description: '',
  images: [],
  site_url: '',
  source_url: '',
  show_source_link: false,
  published: true,
};

const Admin = () => {
  const [session, setSession] = useState(null);
  const [projects, setProjects] = useState([]);
  const [project, setProject] = useState(emptyProject);
  const [editingId, setEditingId] = useState(null);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [working, setWorking] = useState(false);

  const configured = Boolean(
    supabase && process.env.REACT_APP_ADMIN_EMAIL
  );
  const adminUsername = process.env.REACT_APP_ADMIN_USERNAME || 'Akihikoakayaba09';

  useEffect(() => {
    if (!supabase) return undefined;

    let active = true;
    supabase.auth.getSession().then(({ data: { session: currentSession } }) => {
      if (!active || !currentSession) return;
      if (currentSession.user.app_metadata.role === 'admin') {
        setSession(currentSession);
      } else {
        supabase.auth.signOut();
      }
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, currentSession) => {
      if (!active) return;
      if (currentSession?.user?.app_metadata?.role === 'admin') {
        setSession(currentSession);
      } else {
        setSession(null);
      }
    });

    return () => {
      active = false;
      subscription.unsubscribe();
    };
  }, []);

  useEffect(() => {
    if (!session) return;

    let active = true;
    supabase
      .from('projects')
      .select('*')
      .order('position', { ascending: true })
      .then(({ data, error: queryError }) => {
        if (!active) return;
        if (queryError) {
          setError('Não foi possível carregar os projetos. Verifique a configuração do Supabase.');
          console.error('Falha ao carregar projetos no admin:', queryError);
          return;
        }
        setProjects(data || []);
      });

    return () => {
      active = false;
    };
  }, [session]);

  const signIn = async (event) => {
    event.preventDefault();
    setError('');
    setMessage('');
    if (username.trim() !== adminUsername) {
      setError('Usuário ou senha incorretos.');
      return;
    }

    setWorking(true);
    const { data, error: authError } = await supabase.auth.signInWithPassword({
      email: process.env.REACT_APP_ADMIN_EMAIL,
      password,
    });
    setWorking(false);

    if (authError) {
      setError('Usuário ou senha incorretos.');
      return;
    }
    if (data.user.app_metadata.role !== 'admin') {
      await supabase.auth.signOut();
      setError('Esta conta não tem permissão de administrador.');
      return;
    }
    setSession(data.session);
    setPassword('');
  };

  const signOut = async () => {
    const { error: authError } = await supabase.auth.signOut();
    if (authError) {
      setError('Não foi possível sair da conta.');
      console.error('Falha ao encerrar sessão:', authError);
    }
    setSession(null);
  };

  const updateProject = (field, value) => {
    setProject((current) => ({ ...current, [field]: value }));
  };

  const startEditing = (item) => {
    setProject({
      ...item,
      images: item.images || [],
      site_url: item.site_url || '',
      source_url: item.source_url || '',
    });
    setEditingId(item.id);
    setMessage('');
    setError('');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const resetForm = () => {
    setProject(emptyProject);
    setEditingId(null);
  };

  const uploadImages = async (event) => {
    const files = Array.from(event.target.files || []);
    event.target.value = '';
    setError('');
    if (project.images.length + files.length > 10) {
      setError('Cada projeto pode ter no máximo 10 imagens.');
      return;
    }
    if (files.some((file) => !['image/jpeg', 'image/png', 'image/webp'].includes(file.type) || file.size > 4 * 1024 * 1024)) {
      setError('Use imagens JPG, PNG ou WEBP com até 4 MB cada.');
      return;
    }

    setWorking(true);
    try {
      const { uploadPresigned } = await import('@vercel/blob/client');
      const urls = [];
      for (const file of files) {
        const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, '-');
        const blob = await uploadPresigned(`projects/${Date.now()}-${safeName}`, file, {
          access: 'public',
          handleUploadUrl: '/api/upload',
          clientPayload: session.access_token,
          contentType: file.type,
        });
        urls.push(blob.url);
      }
      updateProject('images', [...project.images, ...urls]);
      setMessage('Imagens enviadas. Salve o projeto para publicar as alterações.');
    } catch (uploadError) {
      setError(uploadError.message || 'Não foi possível enviar as imagens.');
      console.error('Falha ao enviar imagens do projeto:', uploadError);
    } finally {
      setWorking(false);
    }
  };

  const saveProject = async (event) => {
    event.preventDefault();
    setError('');
    setMessage('');

    if (!project.title.trim() || !project.description.trim()) {
      setError('Preencha o nome e a descrição do projeto.');
      return;
    }
    if (project.show_source_link && !project.source_url.trim()) {
      setError('Adicione o link do projeto antes de ativar o botão "Ver projeto".');
      return;
    }

    setWorking(true);
    const payload = {
      ...project,
      title: project.title.trim(),
      description: project.description.trim(),
      images: project.images,
      site_url: project.site_url.trim() || null,
      source_url: project.show_source_link ? project.source_url.trim() : null,
      show_source_link: Boolean(project.show_source_link),
      position: Number.isInteger(project.position) ? project.position : projects.length + 1,
      updated_at: new Date().toISOString(),
    };
    const query = editingId
      ? supabase.from('projects').update(payload).eq('id', editingId)
      : supabase.from('projects').insert(payload);
    const { error: saveError } = await query;
    setWorking(false);

    if (saveError) {
      setError('Não foi possível salvar. Verifique as políticas do Supabase.');
      console.error('Falha ao salvar projeto:', saveError);
      return;
    }

    setMessage('Projeto salvo.');
    resetForm();
    const { data, error: queryError } = await supabase
      .from('projects')
      .select('*')
      .order('position', { ascending: true });
    if (queryError) {
      setError('Projeto salvo, mas a lista não pôde ser atualizada.');
      console.error('Falha ao atualizar lista de projetos:', queryError);
    } else {
      setProjects(data || []);
    }
  };

  const deleteProject = async (id) => {
    if (!window.confirm('Tem certeza que deseja excluir este projeto?')) return;
    setError('');
    const { error: deleteError } = await supabase.from('projects').delete().eq('id', id);
    if (deleteError) {
      setError('Não foi possível excluir o projeto.');
      console.error('Falha ao excluir projeto:', deleteError);
      return;
    }
    setProjects((current) => current.filter((item) => item.id !== id));
  };

  const changePassword = async (event) => {
    event.preventDefault();
    setError('');
    setMessage('');
    if (newPassword.length < 8) {
      setError('A nova senha precisa ter pelo menos 8 caracteres.');
      return;
    }

    setWorking(true);
    const { error: passwordError } = await supabase.auth.updateUser({ password: newPassword });
    setWorking(false);
    if (passwordError) {
      setError('Não foi possível alterar a senha.');
      console.error('Falha ao alterar senha:', passwordError);
      return;
    }
    setNewPassword('');
    setMessage('Senha alterada com sucesso.');
  };

  return (
    <section className="page-section admin-section">
      <div className="admin-heading">
        <div>
          <p className="hero-kicker">Área restrita</p>
          <h1 className="admin-title">Administração</h1>
        </div>
        {session && <button className="button button-secondary" type="button" onClick={signOut}>Sair</button>}
      </div>

      {!configured ? (
        <p className="admin-notice" role="alert">
          Configure as variáveis do Supabase e o e-mail do administrador conforme o README para ativar este painel.
        </p>
      ) : !session ? (
        <form className="admin-card admin-login" onSubmit={signIn}>
          <h2>Entrar</h2>
          <label>
            Usuário
            <input value={username} onChange={(event) => setUsername(event.target.value)} autoComplete="username" required />
          </label>
          <label>
            Senha
            <input type="password" value={password} onChange={(event) => setPassword(event.target.value)} autoComplete="current-password" required />
          </label>
          {error && <p className="admin-error" role="alert">{error}</p>}
          <button className="button" type="submit" disabled={working}>{working ? 'Entrando...' : 'Entrar'}</button>
        </form>
      ) : (
        <>
          {error && <p className="admin-error" role="alert">{error}</p>}
          {message && <p className="admin-success" role="status">{message}</p>}

          <form className="admin-card admin-form" onSubmit={saveProject}>
            <h2>{editingId ? 'Editar projeto' : 'Adicionar projeto'}</h2>
            <div className="admin-fields">
              <label>
                Nome
                <input value={project.title} onChange={(event) => updateProject('title', event.target.value)} required />
              </label>
              <label>
                Link do site
                <input type="url" placeholder="https://..." value={project.site_url} onChange={(event) => updateProject('site_url', event.target.value)} />
              </label>
            </div>
            <label>
              Descrição
              <textarea rows="3" value={project.description} onChange={(event) => updateProject('description', event.target.value)} required />
            </label>
            <label className="admin-upload">
              Imagens do carrossel
              <input type="file" accept="image/jpeg,image/png,image/webp" multiple onChange={uploadImages} disabled={working} />
              <small>JPG, PNG ou WEBP, até 4 MB por arquivo e 10 imagens por projeto.</small>
            </label>
            {project.images.length > 0 && (
              <div className="admin-image-list">
                {project.images.map((image, index) => (
                  <div className="admin-image-item" key={`${image}-${index}`}>
                    <img src={image} alt={`Imagem ${index + 1} do projeto`} />
                    <button
                      type="button"
                      className="admin-remove-image"
                      onClick={() => updateProject('images', project.images.filter((_, imageIndex) => imageIndex !== index))}
                    >
                      Remover
                    </button>
                  </div>
                ))}
              </div>
            )}
            <label className="admin-checkbox">
              <input type="checkbox" checked={project.show_source_link} onChange={(event) => updateProject('show_source_link', event.target.checked)} />
              Mostrar botão “Ver projeto”
            </label>
            {project.show_source_link && (
              <label>
                Link do projeto / código
                <input type="url" placeholder="https://..." value={project.source_url} onChange={(event) => updateProject('source_url', event.target.value)} required />
              </label>
            )}
            <label className="admin-checkbox">
              <input type="checkbox" checked={project.published} onChange={(event) => updateProject('published', event.target.checked)} />
              Exibir na página de projetos
            </label>
            <div className="admin-actions">
              <button className="button" type="submit" disabled={working}>{working ? 'Salvando...' : 'Salvar projeto'}</button>
              {editingId && <button className="button button-secondary" type="button" onClick={resetForm}>Cancelar edição</button>}
            </div>
          </form>

          <div className="admin-card admin-project-list">
            <h2>Projetos cadastrados</h2>
            {projects.length === 0 && <p>Nenhum projeto cadastrado.</p>}
            {projects.map((item) => (
              <div className="admin-project-row" key={item.id}>
                <div>
                  <strong>{item.title}</strong>
                  <span>{item.published ? 'Visível' : 'Oculto'}</span>
                </div>
                <div className="admin-actions">
                  <button className="button button-secondary" type="button" onClick={() => startEditing(item)}>Editar</button>
                  <button className="button button-danger" type="button" onClick={() => deleteProject(item.id)}>Excluir</button>
                </div>
              </div>
            ))}
          </div>

          <form className="admin-card password-form" onSubmit={changePassword}>
            <h2>Alterar senha</h2>
            <label>
              Nova senha
              <input type="password" minLength="8" value={newPassword} onChange={(event) => setNewPassword(event.target.value)} autoComplete="new-password" required />
            </label>
            <button className="button button-secondary" type="submit" disabled={working}>Atualizar senha</button>
          </form>
        </>
      )}
    </section>
  );
};

export default Admin;
