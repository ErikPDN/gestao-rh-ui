export const DetalhesFuncionarioSkeleton = () => (
  <div
    role="status"
    aria-label="Carregando detalhes do funcionário"
    className="grid grid-cols-1 items-start gap-4 lg:grid-cols-2"
  >
    <div className="bg-background flex flex-col gap-4 rounded-lg border border-zinc-300 p-5">
      <div className="skeleton-pulse h-5 w-28 rounded-md" />
      <div className="space-y-2">
        <div className="skeleton-pulse h-7 w-40 rounded-md" />
        <div className="skeleton-pulse h-4 w-32 rounded-md" />
      </div>
      <div className="skeleton-pulse h-2 w-full rounded-full" />
      <div className="flex justify-between">
        <div className="skeleton-pulse h-9 w-24 rounded-md" />
        <div className="skeleton-pulse h-9 w-24 rounded-md" />
      </div>
    </div>

    <div className="bg-background rounded-lg border border-zinc-300 p-5">
      <div className="skeleton-pulse h-5 w-16 rounded-md" />
      {Array.from({ length: 5 }, (_, i) => (
        <div
          key={i}
          className="grid grid-cols-[11rem_1fr] items-center border-b border-zinc-200 py-3.5"
        >
          <div className="skeleton-pulse h-5 w-20 rounded-md" />
          <div className="skeleton-pulse h-5 w-32 rounded-md" />
        </div>
      ))}
    </div>
  </div>
)
