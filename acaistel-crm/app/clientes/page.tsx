import { PageHeader } from "@/components/page-header";
import { clientes, diffDays, formatCurrency, formatDate, getClienteStatus } from "@/lib/mock-data";

export default function ClientesPage() {
  return (
    <>
      <PageHeader
        title="Clientes"
        description="Cadastre, filtre e acompanhe os clientes que estão esfriando."
        actions={<><button className="btn ghost">Importar</button><button className="btn primary">Novo cliente</button></>}
      />

      <div className="card" style={{ marginBottom: 16 }}>
        <div className="filters">
          <input className="input" placeholder="Pesquisar por nome ou telefone" style={{ maxWidth: 280 }} />
          <button className="btn">20+ dias</button>
          <button className="btn">45+ dias</button>
          <button className="btn">60+ dias</button>
          <button className="btn">VIP</button>
        </div>
      </div>

      <div className="card">
        <div className="table-wrap">
          <table className="table">
            <thead>
              <tr>
                <th>Cliente</th>
                <th>Telefone</th>
                <th>Última compra</th>
                <th>Dias</th>
                <th>Total gasto</th>
                <th>Pedidos</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {clientes.map((cliente) => {
                const status = getClienteStatus(cliente.ultimaCompra);
                return (
                  <tr key={cliente.id}>
                    <td>
                      <strong>{cliente.nome}</strong>
                      <div className="muted small">{cliente.observacoes}</div>
                    </td>
                    <td>{cliente.telefone}</td>
                    <td>{formatDate(cliente.ultimaCompra)}</td>
                    <td>{diffDays(cliente.ultimaCompra)} dias</td>
                    <td>{formatCurrency(cliente.totalGasto)}</td>
                    <td>{cliente.quantidadePedidos}</td>
                    <td><span className={`badge ${status}`}>{status}</span></td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}
