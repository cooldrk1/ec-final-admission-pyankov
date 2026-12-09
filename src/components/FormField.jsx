// props: label, name, value, onChange, error, type, placeholder, as ('input' | 'textarea')
export default function FormField({
  label,
  name,
  value,
  onChange,
  error,
  type = 'text',
  placeholder,
  as = 'input',
}) {
  const Tag = as
  return (
    <div className={error ? 'field field--error' : 'field'}>
      <label htmlFor={name} className="field__label">
        {label}
      </label>
      <Tag
        id={name}
        name={name}
        type={as === 'input' ? type : undefined}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${name}-error` : undefined}
        className="field__input"
        rows={as === 'textarea' ? 4 : undefined}
      />
      {error && (
        <p id={`${name}-error`} className="field__error">
          {error}
        </p>
      )}
    </div>
  )
}
