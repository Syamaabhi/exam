// Important: DO NOT remove this `ErrorBoundary` component.
class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error('ErrorBoundary caught an error:', error, errorInfo.componentStack);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-gray-50">
          <div className="text-center">
            <h1 className="text-2xl font-bold text-gray-900 mb-4">Something went wrong</h1>
            <p className="text-gray-600 mb-4">We're sorry, but something unexpected happened.</p>
            <button
              onClick={() => window.location.reload()}
              className="btn bg-black text-white px-4 py-2 rounded"
            >
              Reload Page
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

function App() {
  const [currentStep, setCurrentStep] = React.useState('welcome'); // welcome, interview, results
  const [candidateData, setCandidateData] = React.useState(null);
  const [evaluationResults, setEvaluationResults] = React.useState(null);

  const handleStartInterview = (data) => {
    setCandidateData(data);
    setCurrentStep('interview');
  };

  const handleInterviewComplete = (results) => {
    setEvaluationResults(results);
    setCurrentStep('results');
  };

  const handleRestart = () => {
    setCandidateData(null);
    setEvaluationResults(null);
    setCurrentStep('welcome');
  };

  try {
    return (
      <div className="min-h-screen bg-[var(--bg-color)] py-12 px-4 sm:px-6 lg:px-8" data-name="app" data-file="app.js">
        
        {/* Simple Header */}
        <header className="fixed top-0 left-0 right-0 bg-white border-b border-[var(--border-color)] h-16 flex items-center px-8 z-50">
            <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-[var(--accent-color)] rounded-lg flex items-center justify-center text-white font-bold">AI</div>
                <span className="font-semibold text-lg text-[var(--primary-color)]">HireSmart</span>
            </div>
        </header>

        <main className="max-w-7xl mx-auto pt-16">
            {currentStep === 'welcome' && (
                <WelcomeScreen onStart={handleStartInterview} />
            )}

            {currentStep === 'interview' && candidateData && (
                <InterviewSession 
                    candidateData={candidateData} 
                    onComplete={handleInterviewComplete} 
                />
            )}

            {currentStep === 'results' && evaluationResults && (
                <ResultsView 
                    evaluation={evaluationResults} 
                    candidateName={candidateData.name}
                    onRestart={handleRestart}
                />
            )}
        </main>
        
        <footer className="mt-12 text-center text-sm text-[var(--text-muted)]">
            <p>&copy; 2026 AI Interviewer Platform. All rights reserved.</p>
        </footer>
      </div>
    );
  } catch (error) {
    console.error('App component error:', error);
    return null;
  }
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <ErrorBoundary>
    <App />
  </ErrorBoundary>
);