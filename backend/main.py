from collections import defaultdict, deque
from typing import Any

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


class PipelineNode(BaseModel):
    id: str
    type: str
    position: dict[str, Any]
    data: dict[str, Any] = {}


class PipelineEdge(BaseModel):
    id: str | None = None
    source: str
    target: str
    sourceHandle: str | None = None
    targetHandle: str | None = None


class PipelineParseRequest(BaseModel):
    nodes: list[PipelineNode]
    edges: list[PipelineEdge]


def build_graph(nodes: list[PipelineNode], edges: list[PipelineEdge]):
    adjacency: dict[str, list[str]] = defaultdict(list)
    indegree: dict[str, int] = {node.id: 0 for node in nodes}
    node_ids = set(indegree.keys())

    invalid_edges: list[dict[str, str]] = []
    for edge in edges:
        if edge.source not in node_ids or edge.target not in node_ids:
            invalid_edges.append(
                {
                    "edge": edge.id or f"{edge.source}->{edge.target}",
                    "message": "Edge references a missing node",
                }
            )
            continue

        adjacency[edge.source].append(edge.target)
        indegree[edge.target] += 1

    # Ensure each node key exists in adjacency
    for node_id in node_ids:
        adjacency[node_id]

    return adjacency, indegree, invalid_edges


def kahn_toposort(adjacency: dict[str, list[str]], indegree: dict[str, int]):
    queue = deque([node_id for node_id, deg in indegree.items() if deg == 0])
    order: list[str] = []
    visited = 0

    while queue:
        current = queue.popleft()
        order.append(current)
        visited += 1

        for nxt in adjacency[current]:
            indegree[nxt] -= 1
            if indegree[nxt] == 0:
                queue.append(nxt)

    is_dag = visited == len(indegree)
    cyclic_nodes = [] if is_dag else [node_id for node_id, deg in indegree.items() if deg > 0]
    return is_dag, order, cyclic_nodes


@app.get('/')
def read_root():
    return {'Ping': 'Pong'}


@app.post('/pipelines/parse')
def parse_pipeline(payload: PipelineParseRequest):
    adjacency, indegree, invalid_edges = build_graph(payload.nodes, payload.edges)
    is_dag, topological_order, cyclic_nodes = kahn_toposort(adjacency, indegree)

    response = {
        'num_nodes': len(payload.nodes),
        'num_edges': len(payload.edges),
        'is_dag': is_dag,
        'topological_order': topological_order,
    }

    if invalid_edges:
        response['invalid_edges'] = invalid_edges

    if cyclic_nodes:
        response['cyclic_nodes'] = cyclic_nodes

    return response
