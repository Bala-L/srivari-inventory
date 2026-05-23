export function TextField({
  label,
  name,
  value,
  onChange,
  type = 'text',
  placeholder,
  readOnly = false,
  className = '',
  error,
}) {
  return (
    <div className={`flex flex-col gap-1.5 ${className}`}>
      <label className="text-sm font-semibold text-slate-700">{label}</label>
      <input
        name={name}
        type={type}
        value={value}
        placeholder={placeholder}
        onChange={onChange}
        readOnly={readOnly}
        className={`w-full px-4 py-2 bg-white placeholder:text-slate-400 placeholder:text-[15px] border rounded-xl outline-none transition-all ${
          error ? 'border-red-500 focus:ring-1 focus:ring-red-500' : 'border-slate-200 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500'
        }`}
      />
      {error && <p className="text-[11px] text-red-500 font-medium pl-1 leading-none">{error}</p>}
    </div>
  )
}

export function SelectField({ label, name, value, onChange, options, className = '', error }) {
  return (
    <div className={`flex flex-col gap-1.5 ${className}`}>
      <label className="text-sm font-semibold text-slate-700">{label}</label>
      <select 
        name={name} 
        value={value} 
        onChange={onChange}
        className={`w-full px-4 py-2 text-sm placeholder:text-slate-400 placeholder:text-[50px] font-normal  bg-white border rounded-xl outline-none transition-all ${
  value ? 'text-slate-900' : 'text-slate-500'
} ${
  error 
    ? 'border-red-500 focus:ring-1 focus:ring-red-500' 
    : 'border-slate-200 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500'
}`}
      >
        {options.map((opt) => (
          <option key={opt.value ?? opt} value={opt.value ?? opt} className="px-4 py-2 my-1">
            {opt.label ?? opt}
          </option>
        ))}
      </select>
      {error && <p className="text-[11px] text-red-500 font-medium pl-1 leading-none">{error}</p>}
    </div>
  )
}

export function TextAreaField({ label, name, value, onChange, placeholder, className = '', error }) {
  return (
    <div className={`flex flex-col gap-1.5 ${className}`}>
      <label className="text-sm font-semibold text-slate-700">{label}</label>
      <textarea
        name={name}
        value={value}
        placeholder={placeholder}
        onChange={onChange}
        rows={3}
        className={`w-full px-4 py-2 bg-white border rounded-xl outline-none transition-all resize-none ${
          error ? 'border-red-500 focus:ring-1 focus:ring-red-500' : 'border-slate-200 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500'
        }`}
      />
      {error && <p className="text-[11px] text-red-500 font-medium pl-1 leading-none">{error}</p>}
    </div>
  )
}
