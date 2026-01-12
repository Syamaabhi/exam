function WelcomeScreen({ onStart }) {
    const [formData, setFormData] = React.useState({
        name: '',
        role: '',
        skills: ''
    });
    const [isLoading, setIsLoading] = React.useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsLoading(true);
        // Simulate a small delay for "setting up interview"
        setTimeout(() => {
            onStart(formData);
            setIsLoading(false);
        }, 800);
    };

    return (
        <div className="max-w-2xl mx-auto w-full animate-fade-in" data-name="welcome-screen" data-file="components/WelcomeScreen.js">
            <div className="text-center mb-10">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <div className="icon-bot text-3xl text-[var(--accent-color)]"></div>
                </div>
                <h1 className="text-3xl font-bold mb-2 text-[var(--primary-color)]">AI Interviewer</h1>
                <p className="text-[var(--text-muted)]">First Round Technical & Communication Assessment</p>
            </div>

            <div className="card bg-white">
                <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                        <label className="block text-sm font-medium text-[var(--text-main)] mb-1">Full Name</label>
                        <div className="relative">
                            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                <div className="icon-user text-gray-400"></div>
                            </div>
                            <input
                                type="text"
                                required
                                className="input-field pl-10"
                                placeholder="e.g. John Doe"
                                value={formData.name}
                                onChange={(e) => setFormData({...formData, name: e.target.value})}
                            />
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-[var(--text-main)] mb-1">Applied Role</label>
                        <div className="relative">
                            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                <div className="icon-briefcase text-gray-400"></div>
                            </div>
                            <input
                                type="text"
                                required
                                className="input-field pl-10"
                                placeholder="e.g. Senior Frontend Developer"
                                value={formData.role}
                                onChange={(e) => setFormData({...formData, role: e.target.value})}
                            />
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-[var(--text-main)] mb-1">Required Skills (Comma separated)</label>
                        <div className="relative">
                            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                <div className="icon-code text-gray-400"></div>
                            </div>
                            <input
                                type="text"
                                required
                                className="input-field pl-10"
                                placeholder="e.g. React, Node.js, TypeScript, AWS"
                                value={formData.skills}
                                onChange={(e) => setFormData({...formData, skills: e.target.value})}
                            />
                        </div>
                        <p className="text-xs text-gray-500 mt-1">The AI will generate questions based on these skills.</p>
                    </div>

                    <button
                        type="submit"
                        disabled={isLoading}
                        className={`w-full btn btn-primary py-3 text-lg ${isLoading ? 'opacity-75 cursor-not-allowed' : ''}`}
                    >
                        {isLoading ? (
                            <span className="flex items-center gap-2">
                                <span className="icon-loader animate-spin"></span>
                                Preparing Interview...
                            </span>
                        ) : (
                            <span className="flex items-center gap-2">
                                Start Assessment <span className="icon-arrow-right"></span>
                            </span>
                        )}
                    </button>
                </form>
            </div>
            
            <div className="mt-8 grid grid-cols-3 gap-4 text-center text-sm text-[var(--text-muted)]">
                <div>
                    <div className="font-semibold text-[var(--primary-color)]">5 Questions</div>
                    <div>Technical</div>
                </div>
                <div>
                    <div className="font-semibold text-[var(--primary-color)]">3 Questions</div>
                    <div>Communication</div>
                </div>
                <div>
                    <div className="font-semibold text-[var(--primary-color)]">Instant</div>
                    <div>Feedback</div>
                </div>
            </div>
        </div>
    );
}