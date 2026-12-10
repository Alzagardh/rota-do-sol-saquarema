from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.routers import points, auth, admin

app = FastAPI(title="Rota do Sol API", version="1.0.0")

# Configuração de CORS (ajuste as origens conforme necessário)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Registro dos módulos de rotas
app.include_router(points.router, prefix="/api/points", tags=["Pontos Turísticos"])
app.include_router(auth.router, prefix="/api/auth", tags=["Autenticação"])
app.include_router(admin.router, prefix="/api/admin", tags=["Administração"])

@app.get("/")
def read_root():
    return {"message": "Bem-vindo à API da Rota do Sol - Saquarema"}