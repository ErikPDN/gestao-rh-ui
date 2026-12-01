import { Edit, PowerOff } from 'lucide-react'
import { ValorIndisponivel } from '../../../components/ValorIndisponivel'
import type { CargoResponse } from '../../funcionarios/types/cargo-response'
import { TabelaCargosSkeleton } from './TabelaCargosSkeleton'

interface TabelaCargosProps {
  isLoading: boolean
  cargos?: CargoResponse[]
  onEditCargo: (cargo: CargoResponse) => void
  onDesativarCargo: (cargo: CargoResponse) => void
}

export const TabelaCargos = ({
  isLoading,
  cargos,
  onEditCargo,
  onDesativarCargo,
}: TabelaCargosProps) => {
  return (
    <div className="overflow-x-auto rounded-xl border border-zinc-300">
      {isLoading ? (
        <TabelaCargosSkeleton />
      ) : (
        <>
          {cargos && cargos.length !== 0 && (
            <table className="w-full text-left">
              <thead>
                <tr className="bg-zinc-100">
                  <th className="border-b border-zinc-300 p-3 text-sm font-medium text-zinc-500">
                    Cargo
                  </th>
                  <th className="border-b border-zinc-300 p-3 text-sm font-medium text-zinc-500">
                    Faixa Salarial
                  </th>
                  <th className="border-b border-zinc-300 p-3 text-sm font-medium text-zinc-500">
                    Nível
                  </th>
                  <th className="border-b border-zinc-300 p-3 text-right text-sm font-medium text-zinc-500">
                    Funcionários
                  </th>
                  <th className="w-12 border-b border-zinc-300 p-3">
                    <span className="sr-only">Ações</span>
                  </th>
                </tr>
              </thead>

              <tbody>
                {cargos?.map((cargo) => (
                  <tr
                    key={cargo.id}
                    className="bg-background transition-colors duration-75 hover:bg-zinc-100"
                  >
                    <td className="p-3">
                      <span className="text-sm font-medium text-zinc-950">{cargo.nome}</span>
                    </td>
                    <td className="p-3">
                      <span className="text-sm text-zinc-500">
                        {`R$ ${cargo.salarioBase.toLocaleString('pt-BR', {
                          minimumFractionDigits: 2,
                          maximumFractionDigits: 2,
                        })} - R$ ${cargo.salarioTeto.toLocaleString('pt-BR', {
                          minimumFractionDigits: 2,
                          maximumFractionDigits: 2,
                        })}`}
                      </span>
                    </td>
                    <td className="p-3">
                      <span className="text-sm text-zinc-500">{cargo.nivel}</span>
                    </td>
                    <td className="justify-end p-3 text-right">
                      <span className="text-sm text-zinc-950">
                        {cargo.totalFuncionarios ?? <ValorIndisponivel />}
                      </span>
                    </td>

                    <td className="w-12 p-3 text-right">
                      <div className="flex items-center justify-end gap-1">
                        <button
                          type="button"
                          aria-label="Editar cargo"
                          title="Editar cargo"
                          onClick={() => onEditCargo(cargo)}
                          className="mt-1 cursor-pointer rounded-md p-1 text-zinc-500 transition-colors hover:bg-zinc-200 hover:text-zinc-950"
                        >
                          <Edit size={16} />
                        </button>
                        <button
                          type="button"
                          aria-label="Desativar cargo"
                          title="Desativar cargo"
                          onClick={() => onDesativarCargo(cargo)}
                          className="mt-1 cursor-pointer rounded-md p-1 text-zinc-500 transition-colors hover:bg-red-200 hover:text-red-500"
                        >
                          <PowerOff size={16} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </>
      )}
    </div>
  )
}
