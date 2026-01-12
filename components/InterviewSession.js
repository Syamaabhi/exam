function InterviewSession({ candidateData, onComplete }) {
    const [status, setStatus] = React.useState('initializing'); // initializing, active, submitting
    const [questions, setQuestions] = React.useState([]);
    const [currentQIndex, setCurrentQIndex] = React.useState(0);
    const [answers, setAnswers] = React.useState({});
    const [currentAnswer, setCurrentAnswer] = React.useState('');
    const [timeLeft, setTimeLeft] = React.useState(120); // 2 minutes per question

    // Load questions on mount
    React.useEffect(() => {
        async function loadQuestions() {
            try {
                const techQs = await generateQuestions(candidateData.name, candidateData.role, candidateData.skills);
                const commQs = getCommunicationQuestions();
                
                const formattedQuestions = [
                    ...techQs.map(q => ({ type: 'Technical', text: q })),
                    ...commQs.map(q => ({ type: 'Communication', text: q }))
                ];
                
                setQuestions(formattedQuestions);
                setStatus('active');
            } catch (error) {
                console.error("Failed to load questions", error);
                // Handle error appropriately
            }
        }
        loadQuestions();
    }, []);

    // Timer logic
    React.useEffect(() => {
        if (status !== 'active') return;
        
        const timer = setInterval(() => {
            setTimeLeft((prev) => {
                if (prev <= 1) {
                    handleNext(); // Auto advance on timeout
                    return 120;
                }
                return prev - 1;
            });
        }, 1000);
        
        return () => clearInterval(timer);
    }, [status, currentQIndex]); // Reset timer on new question

    const handleNext = () => {
        // Save current answer
        const currentQ = questions[currentQIndex];
        const newAnswers = { ...answers, [currentQ.text]: currentAnswer };
        setAnswers(newAnswers);
        
        if (currentQIndex < questions.length - 1) {
            setCurrentQIndex(prev => prev + 1);
            setCurrentAnswer('');
            setTimeLeft(120);
        } else {
            handleSubmitAll(newAnswers);
        }
    };

    const handleSubmitAll = async (finalAnswers) => {
        setStatus('submitting');
        
        // Structure answers for evaluation
        const technicalQA = questions
            .filter(q => q.type === 'Technical')
            .map(q => ({ question: q.text, answer: finalAnswers[q.text] || "No answer provided" }));
            
        const communicationQA = questions
            .filter(q => q.type === 'Communication')
            .map(q => ({ question: q.text, answer: finalAnswers[q.text] || "No answer provided" }));

        try {
            const evaluation = await evaluateInterview(
                candidateData.name,
                candidateData.role,
                candidateData.skills,
                technicalQA,
                communicationQA
            );
            onComplete(evaluation);
        } catch (error) {
            alert("Evaluation failed. Please try again.");
            setStatus('active');
        }
    };

    if (status === 'initializing') {
        return (
            <div className="flex flex-col items-center justify-center min-h-[50vh] animate-fade-in" data-name="interview-loading">
                <div className="w-16 h-16 border-4 border-[var(--accent-color)] border-t-transparent rounded-full animate-spin mb-4"></div>
                <h2 className="text-xl font-semibold text-[var(--primary-color)]">Generating Assessment Questions...</h2>
                <p className="text-[var(--text-muted)] mt-2">Tailoring questions to {candidateData.role} role</p>
            </div>
        );
    }

    if (status === 'submitting') {
         return (
            <div className="flex flex-col items-center justify-center min-h-[50vh] animate-fade-in" data-name="interview-submitting">
                <div className="w-16 h-16 border-4 border-green-500 border-t-transparent rounded-full animate-spin mb-4"></div>
                <h2 className="text-xl font-semibold text-[var(--primary-color)]">Analyzing Responses...</h2>
                <p className="text-[var(--text-muted)] mt-2">AI is evaluating your technical and communication skills</p>
            </div>
        );
    }

    const currentQ = questions[currentQIndex];
    const progress = ((currentQIndex + 1) / questions.length) * 100;
    const isLastQuestion = currentQIndex === questions.length - 1;

    return (
        <div className="max-w-3xl mx-auto w-full animate-fade-in" data-name="interview-active" data-file="components/InterviewSession.js">
            {/* Header / Progress */}
            <div className="mb-8">
                <div className="flex justify-between items-center mb-2">
                    <span className="text-sm font-medium text-[var(--text-muted)]">
                        Question {currentQIndex + 1} of {questions.length}
                    </span>
                    <span className={`text-sm font-medium flex items-center gap-1 ${timeLeft < 30 ? 'text-red-500' : 'text-[var(--text-muted)]'}`}>
                        <span className="icon-clock text-base"></span>
                        {Math.floor(timeLeft / 60)}:{(timeLeft % 60).toString().padStart(2, '0')}
                    </span>
                </div>
                <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                    <div 
                        className="h-full bg-[var(--accent-color)] transition-all duration-500 ease-out"
                        style={{ width: `${progress}%` }}
                    ></div>
                </div>
            </div>

            {/* Question Card */}
            <div className="card mb-6">
                <div className="mb-4">
                    <span className={`badge ${currentQ.type === 'Technical' ? 'bg-blue-100 text-blue-800' : 'bg-purple-100 text-purple-800'}`}>
                        {currentQ.type}
                    </span>
                </div>
                <h2 className="text-xl font-medium text-[var(--primary-color)] mb-6 leading-relaxed">
                    {currentQ.text}
                </h2>
                
                <textarea
                    className="w-full p-4 border border-[var(--border-color)] rounded-lg focus:ring-2 focus:ring-[var(--accent-color)] focus:border-[var(--accent-color)] focus:outline-none min-h-[200px] text-base"
                    placeholder="Type your answer here..."
                    value={currentAnswer}
                    onChange={(e) => setCurrentAnswer(e.target.value)}
                    autoFocus
                ></textarea>
            </div>

            {/* Actions */}
            <div className="flex justify-end">
                <button
                    onClick={handleNext}
                    disabled={currentAnswer.trim().length === 0}
                    className={`btn btn-primary px-8 py-3 text-lg shadow-lg ${currentAnswer.trim().length === 0 ? 'opacity-50 cursor-not-allowed' : 'hover:-translate-y-1'}`}
                >
                    {isLastQuestion ? 'Submit Assessment' : 'Next Question'}
                </button>
            </div>
        </div>
    );
}