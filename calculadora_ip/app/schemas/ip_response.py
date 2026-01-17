from pydantic import BaseModel
from typing import Optional

class IPResponse(BaseModel):
    ip: str
    is_private: bool
    message: Optional[str] = None
    ip_class: Optional[str] = None
    network_mask: Optional[str] = None
    wildcard: Optional[str] = None
    network_address: Optional[str] = None
    broadcast_address: Optional[str] = None
    host_min: Optional[str] = None
    host_max: Optional[str] = None
    total_hosts: Optional[int] = None

