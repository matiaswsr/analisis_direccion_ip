from pydantic import BaseModel, Field, field_validator

class IPRequest(BaseModel):
    ip: str = Field(
        ...,
        example="10.23.15.1/16",
        description="Dirección IPv4 con máscara CIDR obligatoria"
    )

    @field_validator("ip")
    @classmethod
    def validate_cidr(cls, value: str) -> str:
        if "/" not in value:
            raise ValueError("La IP debe incluir máscara CIDR (ej: /24)")

        ip_part, mask_part = value.split("/", 1)

        if not mask_part.isdigit():
            raise ValueError("La máscara debe ser numérica")

        mask = int(mask_part)
        
        if mask == 0:
            raise ValueError("La máscara /0 no está permitida")

        if mask < 1 or mask > 32:
            raise ValueError("La máscara debe estar entre 1 y 32")
        return value
