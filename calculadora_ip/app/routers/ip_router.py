from fastapi import APIRouter, HTTPException
from app.schemas.ip_request import IPRequest
from app.schemas.ip_response import IPResponse
from app.services.ip_service import analyze_ip

router = APIRouter(tags=["IP Analyzer"])

@router.post("/ip/analyze", response_model=IPResponse)
def analyze_ip_endpoint(payload: IPRequest):
    try:
        result = analyze_ip(payload.ip)
        return result
    except ValueError:
        raise HTTPException(status_code=400, detail="Formato de IP inválido")
