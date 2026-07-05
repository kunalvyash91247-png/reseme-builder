import "../css/Input.css";

function Input({
  type,
  placeholder,
  value,
  onChange,
  icon,
  error,
}) {
  return (
    <div className={`input-group ${error ? "input-error" : ""}`}>
      <span className="input-icon">{icon}</span>

      <input
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
      />
    </div>
  );
}

export default Input;