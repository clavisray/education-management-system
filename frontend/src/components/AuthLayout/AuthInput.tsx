import './AuthInput.css'

type AuthInputProps = {
    label: string;
    type: string;
    value: string;
    placeholder?: string;
    hasError?: string;
    onChange: (value: string) => void;
    className?: string;
}

function AuthInput ({ label, type, value, placeholder, hasError, onChange, className = "",
 }: AuthInputProps) {
    return (
        <label className={`auth-input ${className}`}>
            <span className="auth-input-label">{label}</span>

            <input className={hasError ? "auth-input-field auth-input-field--error" : "auth-input-field"}
            type={type}
            value={value}
            placeholder={placeholder}
            onChange={(event) => onChange(event.target.value)}
            aria-invalid={!!hasError}
            />
            {hasError && (
                <span className="auth-input--error">{hasError}</span>
            )}
        </label>
    );
}

export default AuthInput;