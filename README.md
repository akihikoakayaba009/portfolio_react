
# Portfólio

## Painel de projetos

O painel `/admin` usa Supabase Auth/Postgres e Vercel Blob. O endereço de login é o usuário configurado em `REACT_APP_ADMIN_USERNAME` (padrão: `Akihikoakayaba09`); a autenticação é feita pelo e-mail `REACT_APP_ADMIN_EMAIL` no Supabase. Nenhuma senha fica no código.

1. No Supabase, crie um projeto e execute [`supabase/schema.sql`](./supabase/schema.sql) no SQL Editor.
2. Em Authentication, crie o usuário administrador com o e-mail que será usado em `REACT_APP_ADMIN_EMAIL`. Desative cadastros públicos e atribua `{"role":"admin"}` ao `app_metadata` desse usuário. Não coloque essa permissão em `user_metadata`.
3. Crie um Blob Store na Vercel e vincule-o ao projeto.
4. Configure na Vercel as variáveis de ambiente listadas em [`.env.example`](./.env.example): URL do Supabase, chave pública `anon`, e-mail e nome de usuário do admin. Vincule o Blob Store ao projeto e confirme que `BLOB_STORE_ID`, `VERCEL_OIDC_TOKEN` e `BLOB_WEBHOOK_PUBLIC_KEY` estão disponíveis no ambiente do deploy. A Vercel fornece essas variáveis; o upload não precisa de `BLOB_READ_WRITE_TOKEN`. A chave `service_role` do Supabase nunca deve ser usada no navegador.
5. Faça um novo deploy e acesse `/admin`. Após entrar, é possível cadastrar projetos, enviar até 10 imagens por projeto, ativar o botão “Ver projeto”, informar o link do site e definir se o projeto aparece no portfólio. A nova senha pode ser definida no próprio painel.

Os projetos existentes também estão incluídos no SQL inicial. As imagens ficam no Blob e seus endereços no banco; não são gravadas em `public`, que não é persistente em deploys da Vercel.

Para desenvolvimento local, copie `.env.example` para `.env.local` e preencha as variáveis do Supabase. O upload usa a função `/api/upload` da Vercel, portanto precisa ser testado em um deploy Vercel com Blob configurado.
