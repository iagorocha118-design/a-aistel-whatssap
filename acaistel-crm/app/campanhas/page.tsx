import { PageHeader } from "@/components/page-header";
import { campanhas } from "@/lib/mock-data";

export default function CampanhasPage() {
  return (
    <>
      <PageHeader
        title="Campanhas"
        description="Monte a mensagem, selecione os filtros e organize a fila de envio."
        actions={<button className="btn primary">Salvar campanha</button>}
      />

      <div className="grid-2">
        <div className="card">
          <h3>Nova campanha</h3>
          <div className="form-group">
            <label className="label">Nome da campanha</label>
            <input className="input" defaultValue="Reativação 45 dias" />
          </div>
          <div className="form-group">
            <label className="label">Filtro</label>
            <select className="select" defaultValue="45">
              <option value="20">20+ dias sem comprar</option>
              <option value="45">45+ dias sem comprar</option>
              <option value="60">60+ dias sem comprar</option>
              <option value="90">90+ dias sem comprar</option>
            </select>
          </div>
          <div className="form-group">
            <label className="label">Mensagem</label>
            <textarea className="textarea" defaultValue={`Fala, {nome}! 😄\nPassando para te avisar que hoje tem promoção especial aqui na Açaistel 🍧🔥\nSe quiser, já separo o seu.`} />
          </div>
          <div className="form-group">
            <label className="label">Imagem da campanha</label>
            <input className="input" type="file" />
          </div>
          <div className="form-actions">
            <button className="btn ghost">Selecionar clientes</button>
            <button className="btn primary">Enviar campanha</button>
          </div>
        </div>

        <div className="card">
          <h3>Campanhas criadas</h3>
          {campanhas.map((campanha) => (
            <div key={campanha.id} className="queue-item">
              <div>
                <strong>{campanha.nome}</strong>
                <div className="muted small">Filtro: {campanha.filtroDias}+ dias</div>
                <div className="kpi-row">
                  <span className="kpi-pill">Clientes: {campanha.totalClientes}</span>
                  <span className="kpi-pill">Enviados: {campanha.enviados}</span>
                  <span className="kpi-pill">Respostas: {campanha.respostas}</span>
                </div>
              </div>
              <div>
                <span className="badge esquecido">{campanha.status.replace("_", " ")}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
