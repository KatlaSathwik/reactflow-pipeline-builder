// toolbar.js

import { DraggableNode } from './draggableNode';
import {
  ArrowRight,
  Database,
  Sparkles,
  FileText,
  Globe,
  Calculator,
  Filter,
  Timer,
  Braces,
} from 'lucide-react';

export const PipelineToolbar = () => {
    const nodeCards = [
      { type: 'customInput', label: 'Input', icon: <ArrowRight size={16} /> },
      { type: 'llm', label: 'LLM', icon: <Sparkles size={16} /> },
      { type: 'customOutput', label: 'Output', icon: <Database size={16} /> },
      { type: 'text', label: 'Text', icon: <FileText size={16} /> },
      { type: 'api', label: 'API', icon: <Globe size={16} /> },
      { type: 'math', label: 'Math', icon: <Calculator size={16} /> },
      { type: 'filter', label: 'Filter', icon: <Filter size={16} /> },
      { type: 'delay', label: 'Delay', icon: <Timer size={16} /> },
      { type: 'json', label: 'JSON', icon: <Braces size={16} /> },
    ];

    return (
        <div className="vs-toolbar-shell">
            <div className="vs-toolbar-title">Workflow Nodes</div>
            <div className="vs-toolbar-grid">
                {nodeCards.map((nodeCard) => (
                  <DraggableNode
                    key={nodeCard.type}
                    type={nodeCard.type}
                    label={nodeCard.label}
                    icon={nodeCard.icon}
                  />
                ))}
            </div>
        </div>
    );
};
