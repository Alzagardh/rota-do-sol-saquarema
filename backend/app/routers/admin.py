from fastapi import APIRouter

router = APIRouter(tags=["Admin"])

@router.get("/")
def admin_dashboard():
    return {"message": "Painel administrativo"}