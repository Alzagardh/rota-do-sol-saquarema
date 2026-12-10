from pydantic_settings import BaseSettings

class Settings(BaseSettings):
    MONGO_URI: str = "mongodb://localhost:27017"
    SECRET_KEY: str = "sua-chave-secreta-aqui"

    class Config:
        env_file = ".env"

settings = Settings()