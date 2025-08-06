import { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faEye, faEyeSlash } from "@fortawesome/free-solid-svg-icons";

const Input = ({
    id,
    value,
    onChange,
    placeholder,
    type,
    error,
    errorMessage,
    labelText,
    required,
    disabled,
    className,
    ...props
}) => {
    const [showPassword, setShowPassword] = useState(false);

    const togglePasswordVisibility = () => {
        setShowPassword(!showPassword);
    };

    return (
        <div
            className={`flex flex-col ${className ? className : "w-full"} pt-4`}
        >
            <span className={`${required && "after:content-['*'] after:ml-0.5 after:text-red-500 block"} text-sm font-semibold text-black mb-1`}>
                {labelText}
            </span>
            <div className={`${type === "password" && "relative"}`}>
                <label htmlFor={id} className="sr-only">
                    {labelText}
                </label>
                <input
                    value={value}
                    placeholder={placeholder}
                    type={showPassword ? "text" : type}
                    onChange={onChange}
                    id={id}
                    className={`
                    ${
                        error
                            ? "border-rose-600 focus:border-rose-600 focus:ring-rose-300 focus:ring-1"
                            : "border-gray-300 focus:border-blue-300 focus:ring-sky-500 focus:ring-1"
                    } 
                    ${disabled && "!bg-gray-100"} focus:outline-none placeholder:text-sm bg-white shadow-sm sm:text-sm pz-4 py-3 w-full px-4 mt-1 text-sm rounded-lg border `}
                    disabled={disabled}
                    {...props}
                />
                {type === "password" && (
                    <button
                        type="button"
                        onClick={togglePasswordVisibility}
                        className="absolute inset-y-0 right-0 pr-3 pt-1 flex items-center text-gray-400 hover:text-gray-700 focus:outline-none"
                        aria-label="eye-icon"
                    >
                        <FontAwesomeIcon
                            icon={showPassword ? faEyeSlash : faEye}
                            size="lg"
                        />
                    </button>
                )}
            </div>
            {error ? (
                <p className="text-red-500 text-sm">{errorMessage}</p>
            ) : null}
        </div>
    );
};

export default Input;
