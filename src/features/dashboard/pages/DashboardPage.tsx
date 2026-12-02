import { useEffect } from 'react'
import { toast } from 'sonner'
import { DashboardSection } from '../components/DashboardSection'
import { MetricSection } from '../components/MetricSection'
import { useGetDashboardQuery } from '../hooks'

export default function DashboardPage() {
  const { data: dashboardData, isLoading, isError } = useGetDashboardQuery()

  useEffect(() => {
    if (isError) toast.error('Não foi possível carregar os dados do dashboard.')
  }, [isError])

  return (
    <div className="flex flex-1 flex-col">
      <h1 className="text-2xl font-bold">Dashboard</h1>
      <p className="text-sm text-zinc-500">
        Visão geral do quadro de funcionários e da folha de pagamento
      </p>
      <MetricSection
        isLoading={isLoading}
        funcionariosAtivos={dashboardData?.funcionariosAtivos}
        departamentosAtivos={dashboardData?.departamentosAtivos}
        funcionariosDesligados={dashboardData?.funcionariosDesligados}
        departamentosCadastrados={dashboardData?.departamentosCadastrados}
        cargosAtivos={dashboardData?.cargosAtivos}
        folhaSalarialMensal={dashboardData?.folhaSalarialMensal}
      />
      <DashboardSection
        isLoading={isLoading}
        admissoesRecentes={dashboardData?.admissoesRecentes}
        funcionariosPorDepartamento={dashboardData?.funcionariosPorDepartamento}
      />
    </div>
  )
}
