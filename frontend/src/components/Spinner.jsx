function Spinner() {
    return (
        <div className="fixed inset-0 z-50 flex mb-32 items-center justify-center bg-black bg-opacity-10 backdrop-blur-sm">
            <div className="flex space-x-2">
                <div className="w-4 h-4 rounded-full bg-indigo-600 animate-bounce cursor-wait"></div>
                <div className="w-4 h-4 rounded-full bg-indigo-600 animate-bounce cursor-wait" style={{ animationDelay: '0.1s' }}></div>
                <div className="w-4 h-4 rounded-full bg-indigo-600 animate-bounce cursor-wait" style={{ animationDelay: '0.2s' }}></div>
            </div>
        </div>
    );
}

export default Spinner;
