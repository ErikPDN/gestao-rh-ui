export const CabecalhoFuncionarioSkeleton = () => (
  <div className="flex items-center justify-between">
    <div className="flex items-center gap-4">
      <div className="skeleton-pulse h-16 w-16 rounded-full" />
      <div className="flex flex-col space-y-1.5">
        <div className="flex items-center gap-3">
          <div className="skeleton-pulse h-8 w-56 rounded-md" />
          <div className="skeleton-pulse h-6 w-16 rounded-md" />
        </div>
        <div className="skeleton-pulse h-5 w-48 rounded-md" />
      </div>
    </div>
    <div className="flex gap-2">
      <div className="skeleton-pulse h-8 w-16 rounded-md" />
      <div className="skeleton-pulse h-8 w-20 rounded-md" />
    </div>
  </div>
)
