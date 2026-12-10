from fastapi import APIRouter, Query
from bson import ObjectId
from app.database import database

router = APIRouter(tags=["Points"])

def serializar_ponto(doc: dict) -> dict:
    return {
        "id": str(doc["_id"]),
        "titulo": doc.get("titulo", ""),
        "categoria": doc.get("categoria", "pontos_turisticos"),
        "descricao": doc.get("descricao", ""),
        "imagem": doc.get("imagem", ""),
    }

@router.get("/")
async def get_points(categoria: str | None = Query(default=None)):
    filtro = {}
    if categoria and categoria != "all":
        filtro["categoria"] = categoria

    cursor = database["points"].find(filtro)
    itens = [serializar_ponto(doc) async for doc in cursor]
    return itens

@router.post("/", status_code=201)
async def create_point(payload: dict):
    novo = {
        "titulo": payload.get("titulo", "").strip(),
        "categoria": payload.get("categoria", "pontos_turisticos").strip(),
        "descricao": payload.get("descricao", "").strip(),
        "imagem": payload.get("imagem", "").strip(),
    }
    resultado = await database["points"].insert_one(novo)
    criado = await database["points"].find_one({"_id": resultado.inserted_id})
    return serializar_ponto(criado)

@router.delete("/{point_id}")
async def delete_point(point_id: str):
    if not ObjectId.is_valid(point_id):
        return {"deletado": False, "motivo": "ID inválido"}
    res = await database["points"].delete_one({"_id": ObjectId(point_id)})
    return {"deletado": res.deleted_count == 1}