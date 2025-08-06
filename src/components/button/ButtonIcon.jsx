import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPlus } from "@fortawesome/free-solid-svg-icons";

const ButtonIcon = ({
    onClick,
    icon = faPlus,
    size = "1x",
    color = "bg-black",
    textColor = "text-white",
    className,
    text = "",
    spinner,
    testId,
    ...props
}) => {
    return (
        <button
            type="button"
            onClick={onClick}
            className={`${color} ${textColor} rounded-lg w-10 py-2 mx-1 shadow-md hover:opacity-90 ${className}`}
            aria-label={text || "Icon"}
            test-id={testId}
            {...props}
        >
            <FontAwesomeIcon
                icon={icon}
                size={size}
                className={`${spinner && "animate-spin"}`}
                aria-hidden="true"
            />
            {text && <span className="sr-only">{text}</span>}
        </button>
    );
};
export default ButtonIcon;
