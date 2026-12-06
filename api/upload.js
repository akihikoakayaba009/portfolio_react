const { handleUpload } = require('@vercel/blob/client');
const { createClient } = require('@supabase/supabase-js');

module.exports = async function handler(request, response) {
  if (request.method !== 'POST') {
    response.setHeader('Allow', 'POST');
    return response.status(405).json({ error: 'Método não permitido.' });
  }

  const supabaseUrl = process.env.REACT_APP_SUPABASE_URL || process.env.SUPABASE_URL;
  const supabaseAnonKey = process.env.REACT_APP_SUPABASE_ANON_KEY || process.env.SUPABASE_ANON_KEY;
  if (!supabaseUrl || !supabaseAnonKey) {
    return response.status(500).json({ error: 'Configuração do Supabase ausente.' });
  }

  try {
    const result = await handleUpload({
      body: request.body,
      request,
      onBeforeGenerateToken: async (pathname, clientPayload) => {
        const supabase = createClient(supabaseUrl, supabaseAnonKey);
        const { data: { user }, error } = await supabase.auth.getUser(clientPayload);
        if (error || user?.app_metadata?.role !== 'admin') {
          throw new Error('Acesso não autorizado para enviar imagens.');
        }

        return {
          allowedContentTypes: ['image/jpeg', 'image/png', 'image/webp'],
          maximumSizeInBytes: 4 * 1024 * 1024,
          addRandomSuffix: true,
        };
      },
    });

    return response.status(200).json(result);
  } catch (error) {
    console.error('Falha no upload de imagem:', error);
    return response.status(400).json({ error: error.message || 'Não foi possível enviar a imagem.' });
  }
};
