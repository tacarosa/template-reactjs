import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
    faExclamationCircle,
    faCheckCircle,
    faInfoCircle,
    faTimes,
} from "@fortawesome/free-solid-svg-icons";
import { useEffect, useState } from "react";

const Alert = ({ type, message, absolute = true, className = "", testId }) => {
    const [isVisible, setIsVisible] = useState(true);
    const [isClosed, setIsClosed] = useState(false);
    let textColorClass = "";
    let icon = null;
    let borderLeftColor = "";

    useEffect(() => {
        if (absolute === true) {
            const timer = setTimeout(() => {
                setIsVisible(false);
            }, 5000); // Jeda waktu 5 detik sebelum alert hilang

            return () => clearTimeout(timer);
        }
    }, []);

    switch (type) {
        case "success":
            textColorClass = "text-green-500";
            icon = faCheckCircle;
            borderLeftColor = "border-green-500 bg-green-50";
            break;
        case "warning":
            textColorClass = "text-yellow-500";
            icon = faExclamationCircle;
            borderLeftColor = "border-yellow-500 bg-yellow-50";
            break;
        case "error":
            textColorClass = "text-rose-500";
            icon = faExclamationCircle;
            borderLeftColor = "border-rose-500 bg-rose-50";
            break;
        default:
            textColorClass = "text-blue-500";
            icon = faInfoCircle;
            borderLeftColor = "border-blue-500 bg-blue-50";
            break;
    }

    const handleClose = () => {
        setIsClosed(true);
        setIsVisible(false);
    };

    return (
        <div
            className={`${absolute && "fixed right-0 top-12 z-40 w-80 p-4"} border-l-8 flex items-center p-3 rounded-md text-sm shadow-md m-1 transition-all duration-500 ${textColorClass} ${borderLeftColor} ${className}
            ${
                isVisible && !isClosed
                    ? "opacity-100 translate-x-0"
                    : "opacity-0 translate-x-full -mr-10"
            }
            ${message.length < 1 && "hidden"}
            `}
            test-id={testId || (type ? `alert-${type}` : "alert")}
        >
            <div
                className={`w-6 h-6 flex justify-center items-center rounded-md mr-3 text-wrap`}
            >
                <FontAwesomeIcon icon={icon} />
            </div>
            <p className="text-left">{message}</p>
            {absolute && (
                <button
                    className="ml-auto"
                    onClick={handleClose}
                    aria-label="Close"
                >
                    <FontAwesomeIcon icon={faTimes} />
                </button>
            )}
        </div>
    );
};

export default Alert;
