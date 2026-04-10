import { PageHeader } from "@/components/page-header";
import { clientes } from "@/lib/mock-data";

const badgeFor = (status: string) => {
  switch (status) {
    case "comprou_depois": return "comprou";
    case "nao_comprou": return "nao-comprou";
    case "respondeu": return "respondeu";
    case "parar_mensagens": return "bloqueado";
    default: return "morno";
  }
};

const labelFor = (status: string) => {
  switch (status) {
    case "comprou_depois": return "comprou depois";
    case "nao_comprou": return "não comprou";
    case "respondeu": return "respondeu";
    case "parar_mensagens": return "parar mensagens";
    case "enviado": return "enviado";
    default: return "nenhum";
  }
};

export default function ResultadosPage() {
  return (
    <>
      <PageHeader title="Resultados" description="Marque quem comprou depois da campanha e acompanhe o retorno." />
      <div className="card">
        <div className="table-wrap">
          <table className="table">
            <thead>
              <tr>
                <th>Cliente</th>
                <th>Último contato</th>
                <th>Resultado</th>
                <th>Ações</th>
              </tr>
            </thead>
            <tbody>
              {clientes.map((cliente) => (
                <tr key={cliente.id}>
                  <td>{cliente.nome}</td>
                  <td>{cliente.ultimoContato}</td>
                  <td><span className={`badge ${badgeFor(cliente.statusUltimoContato)}`}>{labelFor(cliente.statusUltimoContato)}</span></td>
                  <td>
                    <div className="actions">
                      <button className="btn ghost">Comprou</button>
                      <button className="btn ghost">Não comprou</button>
                      <button className="btn ghost">Bloquear</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}
