const Button = ({
    text, 
    onClick, 
    type = 'button', 
    color = "bg-bsb-500",
    className, 
    ...props
}) => {
    return (
        <button
            type={type}
            className={`
            px-4 py-2 
            rounded-lg 
            text-white 
            hover:opacity-90
            font-normal
            text-sm	
            min-w-[100px]
            shadow-md ${className} ${color} 
            `}
            onClick={onClick}
            {...props}
            >
            {text}
        </button>
    )
        
};

export default Button;