'use client';
import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import api from '@/lib/api';
import ProblemView from '@/app/components/ProblemView';
import CodeEditor from '@/app/components/CodeEditor';
import Leaderboard from '@/app/components/Leaderboard';
import SubmissionStatus from '@/app/components/SubmissionStatus';

export default function ContestPage() {
    const params = useParams();
    const router = useRouter();
    const contestId = params.contestId;

    const [contest, setContest] = useState(null);
    const [selectedProblem, setSelectedProblem] = useState(null);
    const [submissionId, setSubmissionId] = useState(null);
    const [username, setUsername] = useState('');

    useEffect(() => {
        const storedUsername = localStorage.getItem('username');
        if (!storedUsername) {
            router.push('/');
            return;
        }
        setUsername(storedUsername);
        fetchContest();
    }, [contestId]);

    const fetchContest = async () => {
        try {
            const response = await api.get(`/contests/${contestId}`);
            setContest(response.data);
            if (response.data.problems && response.data.problems.length > 0) {
                setSelectedProblem(response.data.problems[0]);
            }
        } catch (error) {
            console.error('Error fetching contest:', error);
        }
    };

    const handleSubmit = async (code) => {
        try {
            const response = await api.post('/submissions', {
                problemId: selectedProblem.id,
                contestId: contestId,
                username: username,
                code: code,
                language: 'java'
            });
            setSubmissionId(response.data.submissionId);
        } catch (error) {
            console.error('Error submitting code:', error);
        }
    };

    if (!contest) {
        return (
            <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <div style={{ fontSize: '1.25rem' }}>Loading contest...</div>
            </div>
        );
    }

    return (
        <div style={{ minHeight: '100vh', backgroundColor: '#f9fafb', display: 'flex', flexDirection: 'column' }}>
            {/* Header */}
            <header style={{
                backgroundColor: 'white',
                borderBottom: '1px solid #e5e7eb',
                padding: '1rem 1.5rem',
                boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1)'
            }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div>
                        <h1 style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#111827' }}>
                            {contest.name}
                        </h1>
                        <p style={{ fontSize: '0.875rem', color: '#6b7280', marginTop: '0.25rem' }}>
                            {contest.description}
                        </p>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <span style={{ color: '#374151' }}>
              User: <strong>{username}</strong>
            </span>
                        <button
                            onClick={() => {
                                localStorage.clear();
                                router.push('/');
                            }}
                            style={{
                                backgroundColor: '#ef4444',
                                color: 'white',
                                padding: '0.5rem 1rem',
                                borderRadius: '0.375rem',
                                border: 'none',
                                cursor: 'pointer',
                                fontSize: '0.875rem'
                            }}
                            onMouseOver={(e) => e.target.style.backgroundColor = '#dc2626'}
                            onMouseOut={(e) => e.target.style.backgroundColor = '#ef4444'}
                        >
                            Leave Contest
                        </button>
                    </div>
                </div>
            </header>

            <div style={{
                display: 'flex',
                flex: 1,
                height: 'calc(100vh - 80px)',
                overflow: 'hidden'
            }}>
                <div style={{
                    width: '25%',
                    backgroundColor: 'white',
                    borderRight: '1px solid #e5e7eb',
                    overflowY: 'auto'
                }}>
                    <ProblemView
                        problems={contest.problems}
                        selectedProblem={selectedProblem}
                        onSelectProblem={setSelectedProblem}
                    />
                </div>

                <div style={{
                    flex: 1,
                    backgroundColor: 'white',
                    display: 'flex',
                    flexDirection: 'column',
                    borderRight: '1px solid #e5e7eb'
                }}>
                    <CodeEditor
                        onSubmit={handleSubmit}
                        problem={selectedProblem}
                    />
                    {submissionId && (
                        <div style={{ padding: '1rem' }}>
                            <SubmissionStatus
                                submissionId={submissionId}
                                onClose={() => setSubmissionId(null)}
                            />
                        </div>
                    )}
                </div>

                <div style={{
                    width: '25%',
                    backgroundColor: 'white',
                    overflowY: 'auto'
                }}>
                    <Leaderboard contestId={contestId} />
                </div>
            </div>
        </div>
    );
}