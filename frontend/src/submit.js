// submit.js

import { useState } from 'react';
import { useStore } from './store';

const API_BASE_URL = 'http://localhost:8000';

export const SubmitButton = () => {
    const serializePipeline = useStore((state) => state.serializePipeline);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [result, setResult] = useState(null);
    const [error, setError] = useState(null);

    const onSubmit = async () => {
        setIsSubmitting(true);
        setError(null);
        setResult(null);

        try {
            const payload = serializePipeline();
            const response = await fetch(`${API_BASE_URL}/pipelines/parse`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(payload),
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data?.detail || data?.message || 'Pipeline parse failed');
            }

            setResult(data);
        } catch (e) {
            setError(e.message || 'Unknown error');
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="vs-submit-panel">
            <div className="vs-submit-row">
            <button className="vs-submit-button" type="button" onClick={onSubmit} disabled={isSubmitting}>
                {isSubmitting ? 'Validating…' : 'Submit'}
            </button>

            {result ? (
                <div className="vs-submit-meta">
                    <div>Nodes: {result.num_nodes}</div>
                    <div>Edges: {result.num_edges}</div>
                    <span className={`vs-dag-badge ${result.is_dag ? 'vs-dag-badge--true' : 'vs-dag-badge--false'}`}>
                        DAG: {String(result.is_dag)}
                    </span>
                </div>
            ) : null}
            </div>

            {error ? <div className="vs-submit-error">{error}</div> : null}
        </div>
    );
}
