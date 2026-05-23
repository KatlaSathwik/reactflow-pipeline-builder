# VectorShift Workflow Builder

A professional implementation of a workflow builder system with ReactFlow integration and DAG validation backend. Built for maintainability and interview presentation.

## Architecture

### BaseNode System
The core architecture uses a consistent `BaseNode` pattern implemented across all components:
- [`NodeContainer.jsx`](frontend/src/components/nodes/NodeContainer.jsx:3)
- [`NodeHeader.jsx`](frontend/src/components/nodes/NodeHeader.jsx:3)
- [`NodeHandles.jsx`](frontend/src/components/nodes/NodeHandles.jsx:11)
- [`NodeFields.jsx`](frontend/src/components/nodes/NodeFields.jsx:4)
- [`BaseNode.jsx`](frontend/src/components/nodes/BaseNode.jsx:8)

### TextNode Variable Parsing
The TextNode implements dynamic variable parsing with:
- Regex-based extraction in [`textVariableUtils.js`](frontend/src/utils/textVariableUtils.js:5)
- State management via [`useTextVariableParser.js`](frontend/src/hooks/useTextVariableParser.js:4)
- Malformed template detection and UI feedback

### DAG Validation Backend
The backend uses Kahn's Algorithm for validation:
- [`main.py`](backend/main.py:19) implements:
  - `build_graph`
  - `kahn_toposort`
  - `/pipelines/parse` REST endpoint

## Node Types

| Type | Description | Implementation |
|------|-------------|--------------|
| Input | Source node | [`inputNode.js`](frontend/src/nodes/inputNode.js:3) |
| Output | Destination node | [`outputNode.js`](frontend/src/nodes/outputNode.js:3) |
| LLM | Language model node | [`llmNode.js`](frontend/src/nodes/llmNode.js:3) |
| Text | Dynamic text node | [`textNode.js`](frontend/src/nodes/textNode.js:6) |
| API | REST API node | [`apiNode.js`](frontend/src/nodes/apiNode.js:3) |
| Math | Mathematical operations | [`mathNode.js`](frontend/src/nodes/mathNode.js:3) |
| Filter | Conditional filtering | [`filterNode.js`](frontend/src/nodes/filterNode.js:3) |
| Delay | Time-based delay | [`delayNode.js`](frontend/src/nodes/delayNode.js:3) |
| JSON | JSON transformation | [`jsonNode.js`](frontend/src/nodes/jsonNode.js:3) |

## Features

- **Unified node rendering** through BaseNode abstraction
- **Dynamic handle generation** for variable-based connections
- **Production-ready UI** with:
  - Floating action panel
  - Modern toolbar with Lucide icons
  - Micro-interaction polish
- **Backend validation** for pipeline structure

## Setup

```bash
# Install dependencies
npm install

# Run frontend
npm run dev

# Run backend
python backend/main.py
```

## Validation

1. Frontend build:
```bash
npm run build
```

2. Backend validation:
```bash
python -m py_compile backend/main.py
```

## Technical Highlights

- Fixed regex global state bug in variable parsing
- Implemented ReactFlow internals refresh for dynamic handles
- Added null guards and safe JSON parsing for drag operations
- Converted store updates to functional patterns for consistency
- Added malformed template detection with UI feedback

This implementation was built to demonstrate clean architecture, maintainability.