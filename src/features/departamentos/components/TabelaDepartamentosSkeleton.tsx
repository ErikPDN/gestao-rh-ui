const colunas = ['w-28', 'ml-auto w-8', 'ml-auto w-8', 'w-16']

export const TabelaDepartamentosSkeleton = () => (
  <div role="status" aria-label="Carregando departamentos">
    <div className="h-10 border-b border-zinc-300 bg-zinc-100" />
    <table className="w-full">
      <tbody>
        {Array.from({ length: 6 }, (_, i) => (
          <tr key={i} className="border-b border-zinc-200 last:border-b-0">
            <td className="p-3">
              <div className="space-y-2">
                <div className="skeleton-pulse h-3.5 w-40 rounded-md" />
                <div className="skeleton-pulse h-3 w-56 rounded-md" />
              </div>
            </td>
            {colunas.map((coluna, j) => (
              <td key={j} className="p-3">
                <div className={`skeleton-pulse h-3.5 rounded-md ${coluna}`} />
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  </div>
)
