import { TriangleAlert } from 'lucide-react'
import { useGetCargoQuery } from '../hooks/useGetCargoQuery'
import type { FuncionarioResponse } from '../types/funcionario-response'
import { DadosFuncionarioCard } from './DadosFuncionarioCard'
import { DetalhesFuncionarioSkeleton } from './DetalhesFuncionarioSkeleton'
import { RemuneracaoFuncionarioCard } from './RemuneracaoFuncionarioCard'

interface DetalhesFuncionarioProps {
  funcionario?: FuncionarioResponse
  isLoading: boolean
  isError: boolean
}

export const DetalhesFuncionario = ({
  funcionario,
  isLoading,
  isError,
}: DetalhesFuncionarioProps) => {
  const { data: cargo, isLoading: isCargoLoading } = useGetCargoQuery(
    funcionario?.departamentoId,
    funcionario?.cargoId,
  )

  if (isLoading || isCargoLoading) return <DetalhesFuncionarioSkeleton />

  if (isError && !funcionario) {
    return (
      <div
        role="alert"
        className="bg-background flex flex-col items-center gap-2 rounded-lg border border-zinc-300 p-8 text-center"
      >
        <TriangleAlert size={24} className="text-red-500" />
        <p className="text-sm font-medium text-zinc-950">
          Não foi possível carregar os detalhes do funcionário.
        </p>
        <p className="text-sm text-zinc-500">Atualize a página para tentar novamente.</p>
      </div>
    )
  }

  return (
    <div className="grid grid-cols-1 items-start gap-4 lg:grid-cols-2">
      <RemuneracaoFuncionarioCard
        funcionarioSalario={funcionario?.salario}
        cargoSalarioBase={cargo?.salarioBase}
        cargoSalarioTeto={cargo?.salarioTeto}
      />
      <DadosFuncionarioCard
        funcionarioCpf={funcionario?.cpfCnpj}
        funcionarioNascimento={funcionario?.dataNascimento}
        funcionarioNivel={cargo?.nivel}
        funcionarioDataAdmissao={funcionario?.dataAdmissao}
        funcionarioDataDemissao={funcionario?.dataDemissao}
      />
    </div>
  )
}
