import ipaddress

def parse_network(ip_str: str) -> ipaddress.IPv4Network:
    return ipaddress.IPv4Network(ip_str, strict=False)

def is_private(network: ipaddress.IPv4Network) -> bool:
    return network.is_private

def get_ip_class(network: ipaddress.IPv4Network) -> str:
    first_octet = int(str(network.network_address).split(".")[0])
    if 1 <= first_octet <= 126:
        return "A"
    if 128 <= first_octet <= 191:
        return "B"
    if 192 <= first_octet <= 223:
        return "C"
    return "Unknown"

def wildcard_mask(network: ipaddress.IPv4Network) -> str:
    return str(network.hostmask)

def total_hosts(network: ipaddress.IPv4Network) -> int:
    if network.prefixlen >= 31:
        return 0
    return network.num_addresses - 2
