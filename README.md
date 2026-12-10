# Rota do Sol — Guia Turístico de Saquarema (MVP)

Aplicação web full-stack desenvolvida para centralizar e divulgar pontos turísticos, praias, gastronomia, eventos, roteiros e hospedagens de Saquarema (RJ), contando com vitrine pública filtrável e painel administrativo conectado a banco de dados.

---

## 1. Arquitetura e Tecnologias

* **Frontend:** HTML5, CSS3 modular (`main.css`, `admin.css`) e JavaScript Vanilla (`api.js`, `app.js`).
* **Backend:** Python 3 + **FastAPI** + **Uvicorn**, com validação de dados via **Pydantic**.
* **Banco de Dados:** **MongoDB** (driver `pymongo`).

---

## 2. Estrutura de Pastas

```text
rota-do-sol/
├── backend/
│   ├── app/
│   │   ├── main.py          # Inicialização da API FastAPI e configuração de CORS
│   │   ├── database.py      # Conexão com o MongoDB
│   │   ├── schemas.py       # Modelos Pydantic de entrada e saída
│   │   └── routers/
│   │       └── points.py    # Endpoints CRUD (/api/points)
│   └── .env                 # Variáveis de ambiente (MONGO_URI, DB_NAME)
└── frontend/
    ├── index.html           # Vitrine pública com filtros por categoria
    ├── admin.html           # Painel de cadastro e exclusão de locais
    ├── img/                 # Imagens locais das categorias
    └── assets/
        ├── css/
        │   ├── main.css     # Estilos globais e da vitrine pública
        │   └── admin.css    # Estilos do formulário e ações administrativas
        └── js/
            ├── api.js       # Camada de comunicação HTTP (fetch) com a API
            └── app.js       # Renderização dos cards, filtros e fallback inicial