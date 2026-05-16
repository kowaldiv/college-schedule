export function Input({
  className,
  type,
  placeholder,
  onChange,
  required,
  ref,
  onKeyDown,
  disabled,
  autoComplete,
  name,
}: {
  ref?: React.Ref<HTMLInputElement>;
  className?: string;
  type?: "text" | "email" | "password";
  placeholder?: string;
  onChange?: (value: string) => void;
  required?: boolean;
  onKeyDown?: React.KeyboardEventHandler<HTMLInputElement>;
  disabled?: boolean;
  autoComplete?: string;
  name?: string;
}) {
  return (
    <input
      ref={ref}
      className={`${className} border border-border rounded-md sm:rounded-lg px-2 sm:px-3 py-1.5 sm:py-2 sm:text-xl disabled:opacity-50`}
      type={type ? type : "text"}
      name={name}
      autoComplete={autoComplete}
      placeholder={placeholder}
      onChange={(e) => onChange?.(e.target.value)}
      required={required}
      onKeyDown={onKeyDown}
      disabled={disabled}
    />
  );
}
