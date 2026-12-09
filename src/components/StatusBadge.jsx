// props: isOpen (boolean)
export default function StatusBadge({ isOpen }) {
  return (
    <span className={isOpen ? 'status status--open' : 'status status--closed'}>
      <span className="status__dot" aria-hidden="true" />
      {isOpen ? 'Приём открыт' : 'Приём закрыт'}
    </span>
  )
}
