export function InputField({
  id,
  name,
  label,
  value,
  onChange,
  error,
  hint,
  prefix,
  suffix,
  min,
  max,
  step = 'any',
  inputMode = 'decimal',
  placeholder,
}) {
  const hintId = hint ? `${id}-hint` : undefined;
  const errorId = error ? `${id}-error` : undefined;
  const describedBy = [errorId, hintId].filter(Boolean).join(' ') || undefined;

  return (
    <div className={`input-field ${error ? 'input-field--error' : ''}`}>
      <label className="input-field__label" htmlFor={id}>
        {label}
      </label>

      <div className="input-field__control">
        {prefix && (
          <span className="input-field__affix input-field__affix--prefix" aria-hidden="true">
            {prefix}
          </span>
        )}

        <input
          id={id}
          name={name}
          type="number"
          inputMode={inputMode}
          className="input-field__input"
          value={value}
          onChange={onChange}
          min={min}
          max={max}
          step={step}
          placeholder={placeholder}
          aria-invalid={Boolean(error)}
          aria-describedby={describedBy}
        />

        {suffix && (
          <span className="input-field__affix input-field__affix--suffix" aria-hidden="true">
            {suffix}
          </span>
        )}
      </div>

      {error ? (
        <p id={errorId} className="input-field__error" role="alert">
          {error}
        </p>
      ) : (
        hint && (
          <p id={hintId} className="input-field__hint">
            {hint}
          </p>
        )
      )}
    </div>
  );
}

export default InputField;

