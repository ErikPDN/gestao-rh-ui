const colunas = ['w-36', 'w-48', 'w-20', 'ml-auto w-8', 'ml-auto w-12']

export const TabelaCargosSkeleton = () => (
  <div role="status" aria-label="Carregando cargos">
    <div className="h-11 border-b border-zinc-300 bg-zinc-100" />
    <table className="w-full">
      <tbody>
        {Array.from({ length: 6 }, (_, i) => (
          <tr key={i} className="border-b border-zinc-200 last:border-b-0">
            {colunas.map((coluna, j) => (
              <td key={j} className="px-3 py-4">
                <div className={`skeleton-pulse h-3.5 rounded-md ${coluna}`} />
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  </div>
)
