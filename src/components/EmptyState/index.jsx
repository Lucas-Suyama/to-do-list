import './styles.css'

export function EmptyState() {
  return (
    <div className="empty-state">
      <p>Ainda não tem tarefas cadastradas, adicione para começar!</p>
      <img src="/empty.png" alt="" />
    </div>
  )
}