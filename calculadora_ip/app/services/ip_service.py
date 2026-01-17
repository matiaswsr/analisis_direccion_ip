from app.utils.network_calculations import (
    parse_network,
    is_private,
    get_ip_class,
    wildcard_mask,
    total_hosts
)

def analyze_ip(ip_str: str) -> dict:
    network = parse_network(ip_str)

    if not is_private(network):
        return {
            "ip": ip_str,
            "is_private": False,
            "message": "La IP no es privada"
        }

    hosts = list(network.hosts())
    prefix = network.prefixlen

    return {
        "ip": ip_str,
        "is_private": True,
        "ip_class": get_ip_class(network),
        "network_mask": cidr_to_netmask(prefix),
        "wildcard": cidr_to_wildcard(prefix),
        "network_address": str(network.network_address),
        "broadcast_address": str(network.broadcast_address),
        "host_min": str(hosts[0]) if hosts else None,
        "host_max": str(hosts[-1]) if hosts else None,
        "total_hosts": total_hosts(network)
    }

def cidr_to_netmask(cidr: int) -> str:
    mask = (0xffffffff >> (32 - cidr)) << (32 - cidr)
    return ".".join(
        str((mask >> (8 * i)) & 0xff) for i in reversed(range(4))
    )

def cidr_to_wildcard(cidr: int) -> str:
    netmask = (0xffffffff >> (32 - cidr)) << (32 - cidr)
    wildcard = 0xffffffff ^ netmask  # XOR para invertir bits
    return ".".join(
        str((wildcard >> (8 * i)) & 0xff) for i in reversed(range(4))
    )
