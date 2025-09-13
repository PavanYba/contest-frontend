export default function ProblemView({ problems, selectedProblem, onSelectProblem }) {
    return (
        <div style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
            <div style={{
                padding: '1rem',
                borderBottom: '1px solid #e5e7eb'
            }}>
                <h2 style={{ fontSize: '1.125rem', fontWeight: '600', color: '#111827' }}>
                    Problems
                </h2>
            </div>

            <div style={{ padding: '1rem' }}>
                {problems.map((problem, index) => (
                    <button
                        key={problem.id}
                        onClick={() => onSelectProblem(problem)}
                        style={{
                            width: '100%',
                            textAlign: 'left',
                            padding: '0.75rem',
                            marginBottom: '0.5rem',
                            borderRadius: '0.375rem',
                            border: selectedProblem?.id === problem.id ? '2px solid #3b82f6' : '1px solid #e5e7eb',
                            backgroundColor: selectedProblem?.id === problem.id ? '#eff6ff' : '#ffffff',
                            cursor: 'pointer',
                            transition: 'all 0.2s'
                        }}
                        onMouseOver={(e) => {
                            if (selectedProblem?.id !== problem.id) {
                                e.currentTarget.style.backgroundColor = '#f9fafb';
                            }
                        }}
                        onMouseOut={(e) => {
                            if (selectedProblem?.id !== problem.id) {
                                e.currentTarget.style.backgroundColor = '#ffffff';
                            }
                        }}
                    >
                        <div style={{ fontWeight: '500', color: '#111827' }}>
                            {index + 1}. {problem.title}
                        </div>
                    </button>
                ))}
            </div>

            {selectedProblem && (
                <div style={{
                    flex: 1,
                    padding: '1rem',
                    borderTop: '1px solid #e5e7eb',
                    overflowY: 'auto'
                }}>
                    <h3 style={{
                        fontSize: '1.125rem',
                        fontWeight: 'bold',
                        color: '#111827',
                        marginBottom: '0.75rem'
                    }}>
                        {selectedProblem.title}
                    </h3>
                    <div style={{
                        color: '#374151',
                        whiteSpace: 'pre-wrap',
                        lineHeight: '1.6'
                    }}>
                        {selectedProblem.description}
                    </div>
                </div>
            )}
        </div>
    );
}