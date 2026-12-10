from fastapi import APIRouter

router = APIRouter(tags=["Auth"])

@router.post("/login")
def login():
    return {"message": "Rota de autenticação funcionando!"}