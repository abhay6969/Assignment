from fastapi import FastAPI, Request
from fastapi.middleware.cors import CORSMiddleware
from collections import defaultdict

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get('/')
def read_root():
    return {'Ping': 'Pong'}

# ---------- FIXED ENDPOINT ----------
@app.post('/pipelines/parse')
async def parse_pipeline(request: Request):
    data = await request.json()

    nodes = data.get("nodes", [])
    edges = data.get("edges", [])

    print("NODES:", nodes)
    print("EDGES:", edges)

    num_nodes = len(nodes)
    num_edges = len(edges)

    # ----- DAG CHECK -----
    graph = defaultdict(list)
    for edge in edges:
        graph[edge["source"]].append(edge["target"])

    visited = set()
    rec = set()

    def cycle(v):
        visited.add(v)
        rec.add(v)

        for nei in graph[v]:
            if nei not in visited:
                if cycle(nei):
                    return True
            elif nei in rec:
                return True

        rec.remove(v)
        return False

    is_dag = True
    for node in nodes:
        nid = node["id"]
        if nid not in visited:
            if cycle(nid):
                is_dag = False
                break

    return {
        "num_nodes": num_nodes,
        "num_edges": num_edges,
        "is_dag": is_dag
    }