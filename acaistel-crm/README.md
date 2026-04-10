# Açaistel CRM

Painel em Next.js para controlar:
- clientes esquecidos
- campanhas de reativação
- resultados de contato
- preparação para Firebase e WhatsApp oficial

## Como subir no Vercel
1. Envie esta pasta para um repositório no GitHub.
2. No Vercel, clique em **Add New Project**.
3. Importe o repositório.
4. Adicione as variáveis do arquivo `.env.example` em **Settings > Environment Variables**.
5. Faça o deploy.

## Rodar localmente
```bash
npm install
npm run dev
```

## O que já vem pronto
- Dashboard
- Tela de clientes
- Tela de campanhas
- Tela de resultados
- Tela de configurações
- Rotas API de exemplo em `/api/clientes` e `/api/campanhas`

## Como conectar no Firebase
1. Crie um projeto no Firebase.
2. Ative o Firestore.
3. Registre um app web.
4. Copie as chaves para o `.env.local` com base no `.env.example`.
5. Troque os dados mockados do arquivo `lib/mock-data.ts` por consultas reais ao Firestore.

Arquivos principais:
- `lib/firebase.ts`
- `app/clientes/page.tsx`
- `app/campanhas/page.tsx`
- `app/resultados/page.tsx`

## Como preparar o WhatsApp oficial
1. Crie uma conta no Meta Business.
2. Crie um app no Meta for Developers.
3. Ative a WhatsApp Business Platform.
4. Pegue:
   - `WHATSAPP_ACCESS_TOKEN`
   - `WHATSAPP_PHONE_NUMBER_ID`
   - `WHATSAPP_VERIFY_TOKEN`
5. Crie uma rota de envio no servidor e uma rota webhook.

Sugestão de próximos arquivos:
- `app/api/whatsapp/send/route.ts`
- `app/api/whatsapp/webhook/route.ts`

## Observação importante
A base entregue aqui está pronta para Vercel e para evolução com Firebase. A conexão real com o WhatsApp oficial precisa das credenciais da sua conta Meta.
