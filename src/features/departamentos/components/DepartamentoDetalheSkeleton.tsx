import { TabelaCargosSkeleton } from './TabelaCargosSkeleton'

export const DepartamentoDetalheSkeleton = () => (
  <div
    role="status"
    aria-label="Carregando departamento"
    className="flex flex-1 flex-col space-y-6"
  >
    <div className="flex items-center justify-between">
      <div className="flex flex-col gap-2">
        <div className="flex items-center gap-3">
          <div className="skeleton-pulse h-8 w-56 rounded-md" />
          <div className="skeleton-pulse h-6 w-16 rounded-md" />
        </div>
        <div className="skeleton-pulse h-4 w-80 rounded-md" />
      </div>
      <div className="flex gap-2">
        <div className="skeleton-pulse h-8 w-16 rounded-md" />
        <div className="skeleton-pulse h-8 w-24 rounded-md" />
      </div>
    </div>

    <div className="flex min-h-18 w-full items-center gap-10 rounded-lg border border-gray-200 bg-white px-6 py-4">
      <div className="skeleton-pulse h-3 w-12 rounded-md" />
      <div className="flex items-center gap-2">
        <div className="skeleton-pulse h-9 w-9 rounded-full" />
        <div className="space-y-1.5">
          <div className="skeleton-pulse h-3.5 w-36 rounded-md" />
          <div className="skeleton-pulse h-3 w-24 rounded-md" />
        </div>
      </div>
      <div className="skeleton-pulse ml-auto h-8 w-28 rounded-md" />
    </div>

    <div className="flex items-center justify-between">
      <div className="flex gap-4">
        <div className="skeleton-pulse h-9 w-20 rounded-md" />
        <div className="skeleton-pulse h-9 w-32 rounded-md" />
      </div>
      <div className="skeleton-pulse h-9 w-32 rounded-md" />
    </div>

    <div className="overflow-hidden rounded-xl border border-zinc-300">
      <TabelaCargosSkeleton />
    </div>
  </div>
)
