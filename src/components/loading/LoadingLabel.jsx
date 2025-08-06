const LoadingLabel = ({size, className, color}) => {
    return (
        <div className={`animate-pulse ${size === "md" ? "w-40" : "w-28"} ${className}`}>
            <div className={`${size === "md" ? "h-6" : "h-2"} bg-white rounded ${color}`}></div>
        </div>
    );
};

export default LoadingLabel;
