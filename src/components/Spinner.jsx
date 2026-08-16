function Spinner() {
    return (
        <div className="flex justify-center items-center py-12">
            <div className="relative w-16 h-16">
                <div className="absolute inset-0 rounded-full border-4 border-blue-800"></div>
                <div className="absolute inset-0 rounded-full border-4 border-transparent border-t-blue-400 border-r-blue-400 animate-spin"></div>
            </div>
            <p className="ml-4 text-white text-lg font-semibold">Loading posts...</p>
        </div>
    );
}
export default Spinner