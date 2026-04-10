import { PageHeader } from "@/components/page-header";

export default function ConfiguracoesPage() {
  return (
    <>
      <PageHeader title="Configurações" description="Defina os intervalos e deixe o sistema pronto para o Firebase e WhatsApp." />
      <div className="grid-2">
        <div className="card">
          <h3>Regras de clientes</h3>
          <div className="form-group"><label className="label">Ativo até</label><input className="input" defaultValue="19" /></div>
          <div className="form-group"><label className="label">Morno até</label><input className="input" defaultValue="44" /></div>
          <div className="form-group"><label className="label">Esquecido até</label><input className="input" defaultValue="59" /></div>
          <div className="form-group"><label className="label">Intervalo mínimo entre campanhas (dias)</label><input className="input" defaultValue="15" /></div>
          <button className="btn primary">Salvar regras</button>
        </div>

        <div className="card">
          <h3>Integrações</h3>
          <p className="muted">Preencha as variáveis no Vercel para ativar o Firebase e preparar a conexão oficial do WhatsApp.</p>
          <div className="form-group"><label className="label">Projeto Firebase</label><input className="input" placeholder="NEXT_PUBLIC_FIREBASE_PROJECT_ID" /></div>
          <div className="form-group"><label className="label">Phone Number ID do WhatsApp</label><input className="input" placeholder="WHATSAPP_PHONE_NUMBER_ID" /></div>
          <div className="form-group"><label className="label">Verify Token</label><input className="input" placeholder="WHATSAPP_VERIFY_TOKEN" /></div>
          <button className="btn ghost">Ver README</button>
        </div>
      </div>
    </>
  );
}
