function ResultsView({ evaluation, candidateName, onRestart }) {
    
    // Setup chart data logic safely
    React.useEffect(() => {
        const ctx = document.getElementById('scoreChart');
        if (ctx && window.Chart) {
            const chart = new window.Chart(ctx, {
                type: 'doughnut',
                data: {
                    labels: ['Technical', 'Communication'],
                    datasets: [{
                        data: [evaluation.technical_score, evaluation.communication_score],
                        backgroundColor: ['#2563eb', '#9333ea'],
                        borderWidth: 0
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    cutout: '75%',
                    plugins: {
                        legend: { display: false }
                    }
                }
            });
            return () => chart.destroy();
        }
    }, [evaluation]);

    const isPass = evaluation.result.toLowerCase() === 'pass';
    const scoreColor = isPass ? 'text-green-600' : 'text-red-600';
    const resultBg = isPass ? 'bg-green-50' : 'bg-red-50';
    const resultBorder = isPass ? 'border-green-200' : 'border-red-200';

    return (
        <div className="max-w-4xl mx-auto w-full animate-fade-in pb-12" data-name="results-view" data-file="components/ResultsView.js">
            <div className="text-center mb-10">
                <h1 className="text-3xl font-bold mb-2 text-[var(--primary-color)]">Assessment Report</h1>
                <p className="text-[var(--text-muted)]">Candidate: <span className="font-semibold text-black">{candidateName}</span></p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                {/* Overall Score Card */}
                <div className={`card ${resultBg} ${resultBorder} border-2 flex flex-col items-center justify-center p-8`}>
                    <div className="text-[var(--text-muted)] font-medium mb-2 uppercase tracking-wide text-xs">Overall Score</div>
                    <div className={`text-5xl font-bold mb-2 ${scoreColor}`}>{evaluation.overall_score}</div>
                    <div className={`badge ${isPass ? 'bg-green-200 text-green-800' : 'bg-red-200 text-red-800'} px-3 py-1 text-sm uppercase font-bold`}>
                        {evaluation.result}
                    </div>
                </div>

                {/* Technical Score */}
                <div className="card flex flex-col items-center justify-center p-8 relative overflow-hidden">
                    <div className="absolute top-0 right-0 p-4 opacity-10">
                        <div className="icon-code text-6xl"></div>
                    </div>
                    <div className="text-[var(--text-muted)] font-medium mb-2 uppercase tracking-wide text-xs">Technical</div>
                    <div className="text-4xl font-bold text-blue-600">{evaluation.technical_score}</div>
                    <div className="text-xs text-gray-400 mt-2">out of 100</div>
                </div>

                {/* Communication Score */}
                <div className="card flex flex-col items-center justify-center p-8 relative overflow-hidden">
                    <div className="absolute top-0 right-0 p-4 opacity-10">
                        <div className="icon-message-circle text-6xl"></div>
                    </div>
                    <div className="text-[var(--text-muted)] font-medium mb-2 uppercase tracking-wide text-xs">Communication</div>
                    <div className="text-4xl font-bold text-purple-600">{evaluation.communication_score}</div>
                    <div className="text-xs text-gray-400 mt-2">out of 100</div>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                {/* Recommendation */}
                <div className="card border-l-4 border-l-blue-600">
                    <h3 className="font-semibold text-lg mb-3 flex items-center gap-2">
                        <div className="icon-file-check text-blue-600"></div> Recommendation
                    </h3>
                    <p className="text-xl font-medium">{evaluation.recommendation}</p>
                </div>
                 
                 {/* Chart (Visual only) */}
                <div className="card flex items-center justify-between">
                     <div className="h-24 w-24 relative mx-auto">
                        <canvas id="scoreChart"></canvas>
                        <div className="absolute inset-0 flex items-center justify-center text-xs font-bold text-gray-400 pointer-events-none">
                            VS
                        </div>
                     </div>
                     <div className="flex-1 ml-6 text-sm text-gray-600">
                        <div className="flex items-center gap-2 mb-1">
                            <span className="w-3 h-3 rounded-full bg-blue-600"></span> Technical
                        </div>
                        <div className="flex items-center gap-2">
                            <span className="w-3 h-3 rounded-full bg-purple-600"></span> Communication
                        </div>
                     </div>
                </div>
            </div>

            {/* Detailed Feedback */}
            <div className="card mb-8">
                <h3 className="font-semibold text-lg mb-4 border-b pb-2">Detailed Analysis</h3>
                
                <div className="mb-6">
                    <h4 className="font-medium text-green-700 mb-2 flex items-center gap-2">
                        <div className="icon-thumbs-up"></div> Key Strengths
                    </h4>
                    <p className="text-gray-700 leading-relaxed bg-green-50 p-4 rounded-md">{evaluation.strengths}</p>
                </div>

                <div className="mb-6">
                    <h4 className="font-medium text-amber-700 mb-2 flex items-center gap-2">
                        <div className="icon-triangle-alert"></div> Areas for Improvement
                    </h4>
                    <p className="text-gray-700 leading-relaxed bg-amber-50 p-4 rounded-md">{evaluation.weaknesses}</p>
                </div>

                <div>
                    <h4 className="font-medium text-[var(--primary-color)] mb-2 flex items-center gap-2">
                        <div className="icon-clipboard-list"></div> Full Feedback
                    </h4>
                    <p className="text-gray-600 leading-relaxed whitespace-pre-line">{evaluation.detailed_feedback}</p>
                </div>
            </div>

            <div className="text-center">
                <button 
                    onClick={onRestart}
                    className="btn btn-secondary gap-2"
                >
                    <div className="icon-refresh-ccw"></div> Start New Interview
                </button>
            </div>
        </div>
    );
}