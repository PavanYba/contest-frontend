'use client';
import { useState } from 'react';

export default function CodeEditor({ onSubmit, problem }) {
    const [code, setCode] = useState(`public class Main {
    public static void main(String[] args) {
        // Write your solution here
        
    }
}`);

    const handleSubmit = () => {
        if (code.trim()) {
            onSubmit(code);
        }
    };

    return (
        <div style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
            <div style={{
                padding: '1rem',
                borderBottom: '1px solid #e5e7eb',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center'
            }}>
                <h2 style={{ fontSize: '1.125rem', fontWeight: '600', color: '#111827' }}>
                    Code Editor
                </h2>
                <span style={{
                    fontSize: '0.875rem',
                    color: '#6b7280',
                    padding: '0.25rem 0.75rem',
                    backgroundColor: '#f3f4f6',
                    borderRadius: '0.25rem'
                }}>
          Java
        </span>
            </div>

            <div style={{ flex: 1, padding: '1rem' }}>
        <textarea
            value={code}
            onChange={(e) => setCode(e.target.value)}
            style={{
                width: '100%',
                height: '100%',
                padding: '1rem',
                fontFamily: 'monospace',
                fontSize: '0.875rem',
                border: '1px solid #d1d5db',
                borderRadius: '0.375rem',
                resize: 'none',
                outline: 'none'
            }}
            onFocus={(e) => e.target.style.borderColor = '#3b82f6'}
            onBlur={(e) => e.target.style.borderColor = '#d1d5db'}
            placeholder="Write your code here..."
            spellCheck={false}
        />
            </div>

            <div style={{ padding: '1rem', borderTop: '1px solid #e5e7eb' }}>
                <button
                    onClick={handleSubmit}
                    style={{
                        width: '100%',
                        backgroundColor: '#10b981',
                        color: 'white',
                        fontWeight: '500',
                        padding: '0.75rem',
                        borderRadius: '0.375rem',
                        border: 'none',
                        cursor: 'pointer',
                        fontSize: '1rem'
                    }}
                    onMouseOver={(e) => e.target.style.backgroundColor = '#059669'}
                    onMouseOut={(e) => e.target.style.backgroundColor = '#10b981'}
                >
                    Submit Solution
                </button>
            </div>
        </div>
    );
}