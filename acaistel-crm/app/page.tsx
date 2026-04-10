import { PageHeader } from "@/components/page-header";
import { campanhas, clientes, diffDays, filaEnvio, getClienteStatus } from "@/lib/mock-data";

export default function HomePage() {
  const esquecidos = clientes.filter((c) => ["esquecido", "perdido"].includes(getClienteStatus(c.ultimaCompra))).length;
  const ativos = clientes.filter((c) => getClienteStatus(c.ultimaCompra) === "ativo").length;
  const campanhasAtivas = campanhas.filter((c) => c.status === "em_andamento").length;

  return (
    <>
      <PageHeader
        title="Dashboard"
        description="Controle seus clientes esquecidos, campanhas e resultados em um só painel."
        actions={<button className="btn primary">Nova campanha</button>}
      />

      <div className="grid-4">
        <div className="card"><div className="muted">Clientes totais</div><div className="metric">{clientes.length}</div></div>
        <div className="card"><div className="muted">Ativos</div><div className="metric">{ativos}</div></div>
        <div className="card"><div className="muted">Esquecidos / perdidos</div><div className="metric">{esquecidos}</div></div>
        <div className="card"><div className="muted">Campanhas em andamento</div><div className="metric">{campanhasAtivas}</div></div>
      </div>

      <div style={{ height: 16 }} />

      <div className="grid-2">
        <div className="card">
          <h3>Clientes para reativar</h3>
          <p className="muted">Lista rápida com base no tempo sem compra.</p>
          <div className="table-wrap">
            <table className="table">
              <thead>
                <tr>
                  <th>Cliente</th>
                  <th>Dias sem comprar</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {clientes.map((cliente) => {
                  const status = getClienteStatus(cliente.ultimaCompra);
                  return (
                    <tr key={cliente.id}>
                      <td>{cliente.nome}</td>
                      <td>{diffDays(cliente.ultimaCompra)} dias</td>
                      <td><span className={`badge ${status}`}>{status}</span></td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        <div className="card">
          <h3>Fila da campanha atual</h3>
          <p className="muted">Visual para você acompanhar a ordem dos envios.</p>
          {filaEnvio.map((item) => (
            <div className="queue-item" key={item.telefone}>
              <div>
                <strong>{item.nome}</strong>
                <div className="muted small">{item.telefone}</div>
              </div>
              <div style={{ textAlign: "right" }}>
                <div>{item.horario}</div>
                <div className="muted small">{item.status}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
