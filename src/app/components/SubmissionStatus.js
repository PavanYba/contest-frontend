'use client';
import { useState, useEffect } from 'react';
import api from '@/lib/api';

export default function SubmissionStatus({ submissionId, onClose }) {
    const [status, setStatus] = useState('Pending');
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const pollStatus = setInterval(async () => {
            try {
                const response = await api.get(`/submissions/${submissionId}`);
                setStatus(response.data.status);

                if (response.data.status !== 'Pending' && response.data.status !== 'Running') {
                    clearInterval(pollStatus);
                    setLoading(false);
                }
            } catch (error) {
                console.error('Error fetching status:', error);
            }
        }, 2000);

        return () => clearInterval(pollStatus);
    }, [submissionId]);

    const getStatusColor = () => {
        switch (status) {
            case 'Accepted': return 'bg-green-100 text-green-800 border-green-300';
            case 'Wrong Answer': return 'bg-red-100 text-red-800 border-red-300';
            case 'Running': return 'bg-blue-100 text-blue-800 border-blue-300';
            case 'Pending': return 'bg-yellow-100 text-yellow-800 border-yellow-300';
            default: return 'bg-gray-100 text-gray-800 border-gray-300';
        }
    };

    return (
        <div className={`p-4 rounded-lg border-2 ${getStatusColor()}`}>
            <div className="flex justify-between items-center">
                <div>
                    <span className="font-semibold">Submission #{submissionId}</span>
                    <p className="text-sm mt-1">
                        Status: <strong>{status}</strong>
                        {loading && <span className="ml-2">...</span>}
                    </p>
                </div>
                <button
                    onClick={onClose}
                    className="text-gray-600 hover:text-gray-900 text-xl font-bold"
                >
                    ×
                </button>
            </div>
        </div>
    );
}