const LoadingSkeletonData = () => {
    return (
        <div className="animate-pulse flex flex-col space-x-6 pt-10 gap-5">
            <div className="flex justify-end gap-3 w-full pl-6 pb-6">
                <div className="h-10 w-1/6 bg-slate-100 rounded-lg col-span-2"></div>
                <div className="h-10 w-1/6 bg-slate-100 rounded-lg col-span-2"></div>
            </div>
            <div className="h-3 bg-slate-200 rounded col-span-2"></div>
            <div className="grid grid-cols-3 gap-4">
                <div className="h-3 bg-slate-200 rounded col-span-1"></div>
                <div className="h-3 bg-slate-200 rounded col-span-2"></div>
            </div>
            <div className="grid grid-cols-4 gap-4">
                <div className="h-3 bg-slate-200 rounded col-span-1"></div>
                <div className="h-3 bg-slate-200 rounded col-span-3"></div>
            </div>
            <div className="grid grid-cols-5 gap-4">
                <div className="h-3 bg-slate-200 rounded col-span-1"></div>
                <div className="h-3 bg-slate-200 rounded col-span-4"></div>
            </div>
            <div className="grid grid-cols-3 gap-4">
                <div className="h-3 bg-slate-200 rounded col-span-2"></div>
                <div className="h-3 bg-slate-200 rounded col-span-1"></div>
            </div>
            <div className="grid grid-cols-4 gap-4">
                <div className="h-3 bg-slate-200 rounded col-span-1"></div>
                <div className="h-3 bg-slate-200 rounded col-span-3"></div>
            </div>
            <div className="grid grid-cols-5 gap-4">
                <div className="h-3 bg-slate-200 rounded col-span-1"></div>
                <div className="h-3 bg-slate-200 rounded col-span-4"></div>
            </div>
            <div className="grid grid-cols-3 gap-4">
                <div className="h-3 bg-slate-200 rounded col-span-1"></div>
                <div className="h-3 bg-slate-200 rounded col-span-2"></div>
            </div>
            <div className="grid grid-cols-4 gap-4">
                <div className="h-3 bg-slate-200 rounded col-span-1"></div>
                <div className="h-3 bg-slate-200 rounded col-span-3"></div>
            </div>
            <div className="grid grid-cols-5 gap-4">
                <div className="h-3 bg-slate-200 rounded col-span-4"></div>
            </div>
        </div>
    );
};

export default LoadingSkeletonData;
