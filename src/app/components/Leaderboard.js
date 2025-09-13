'use client';
import { useState, useEffect } from 'react';
import api from '@/lib/api';

export default function Leaderboard({ contestId }) {
    const [leaderboard, setLeaderboard] = useState([]);

    useEffect(() => {
        fetchLeaderboard();
        const interval = setInterval(fetchLeaderboard, 15000);
        return () => clearInterval(interval);
    }, [contestId]);

    const fetchLeaderboard = async () => {
        try {
            const response = await api.get(`/contests/${contestId}/leaderboard`);
            setLeaderboard(response.data);
        } catch (error) {
            console.error('Error fetching leaderboard:', error);
        }
    };

    return (
        <div style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
            <div style={{
                padding: '1rem',
                borderBottom: '1px solid #e5e7eb'
            }}>
                <h2 style={{ fontSize: '1.125rem', fontWeight: '600', color: '#111827' }}>
                    Live Leaderboard
                </h2>
                <p style={{ fontSize: '0.75rem', color: '#6b7280', marginTop: '0.25rem' }}>
                    Updates every 15 seconds
                </p>
            </div>

            <div style={{ flex: 1, padding: '1rem', overflowY: 'auto' }}>
                {leaderboard.length === 0 ? (
                    <div style={{
                        textAlign: 'center',
                        paddingTop: '2rem',
                        color: '#6b7280'
                    }}>
                        <p>No submissions yet</p>
                        <p style={{ fontSize: '0.875rem', marginTop: '0.5rem' }}>
                            Be the first to solve!
                        </p>
                    </div>
                ) : (
                    <div>
                        {leaderboard.map((entry) => (
                            <div
                                key={entry.username}
                                style={{
                                    padding: '0.75rem',
                                    marginBottom: '0.5rem',
                                    backgroundColor: '#f9fafb',
                                    borderRadius: '0.375rem',
                                    border: '1px solid #e5e7eb'
                                }}
                            >
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                    <div>
                                        <div style={{ fontWeight: '500', color: '#111827' }}>
                                            #{entry.rank} {entry.username}
                                        </div>
                                        <div style={{ fontSize: '0.875rem', color: '#6b7280' }}>
                                            {entry.solvedCount} solved
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}