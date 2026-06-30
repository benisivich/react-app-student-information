export default function InputField({ label, type, name, value, onChange, error, placeholder }) {
  return (
    <div className="input-group">
      <label className="input-label">{label}</label>
      <input
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className={`input-control ${error ? 'input-error-border' : ''}`}
      />
      {error && <span className="error-message">{error}</span>}
    </div>
  );
}
