# 🌐 API de Análisis de Direcciones IP Privadas

![FastAPI](https://img.shields.io/badge/FastAPI-005571?style=flat&logo=fastapi)
![Python](https://img.shields.io/badge/Python-3.10+-blue?style=flat&logo=python)
![Version](https://img.shields.io/badge/Version-1.0-success)
![Status](https://img.shields.io/badge/Status-Activo-brightgreen)

API desarrollada en **FastAPI (Python)** para el análisis de direcciones **IPv4 privadas con máscara CIDR**, validando su formato y devolviendo información detallada de red de manera clara, segura y escalable.

---

## 🚀 Introducción

En la actualidad, el desarrollo de **APIs robustas, seguras y escalables** es una competencia fundamental para cualquier desarrollador backend. Las APIs son el núcleo de la comunicación entre:

- 🌐 Aplicaciones web  
- 📱 Aplicaciones móviles  
- 🧩 Microservicios  
- 📡 Dispositivos IoT  
- 🔗 Plataformas externas  

Construir una API profesional no implica únicamente exponer endpoints, sino también:

- 📜 Definir contratos claros  
- ✅ Validar exhaustivamente los datos de entrada  
- ⚠️ Manejar errores de forma consistente  
- 🧱 Separar responsabilidades en capas  
- 📈 Diseñar pensando en escalabilidad y mantenimiento  

En este contexto, **FastAPI** se posiciona como uno de los frameworks más potentes del ecosistema Python para el desarrollo de APIs modernas.

## 🎨 Frontend y Experiencia de Usuario

El proyecto incorpora un **frontend web moderno** desarrollado con:

- 🧱 **HTML**
- ⚡ **JavaScript**
- 🎨 **Tailwind CSS**

El objetivo es brindar una experiencia clara, responsiva y alineada con el dominio técnico de **redes**.

### 🧭 Características del frontend

- Ingreso guiado de **dirección IP y máscara**
- Validación de:
  - Rango de cada octeto
  - Máscara CIDR válida
- Reducción de errores antes de enviar la solicitud
- Comunicación con el backend mediante:
  - `Fetch API`
  - `async / await`

Durante el procesamiento, se utiliza un **skeleton loader animado**, ofreciendo feedback visual inmediato al usuario.

### 📊 Presentación de resultados

Los resultados se muestran en un diseño tipo **dashboard**, donde:

- 📌 KPIs muestran métricas principales
- 🧾 Información técnica organizada en cards
- 🎯 Indicadores visuales (colores e íconos) para distinguir si la IP es privada

Este enfoque permite presentar información técnica compleja de forma **clara, accesible y estética**, manteniendo una correcta separación entre frontend y backend.


## ⚡ ¿Por qué FastAPI?

FastAPI fue elegido por las siguientes razones técnicas y estratégicas:

- 🚀 Alto rendimiento
- 🧠 Tipado fuerte y validaciones automáticas
- 📄 Documentación OpenAPI automática (Swagger / ReDoc)
- 🛠️ Excelente experiencia de desarrollo
- 🧩 Arquitectura limpia y escalable
- 🔌 Ideal para microservicios y APIs de propósito general

FastAPI permite aplicar buenas prácticas de ingeniería sin sacrificar velocidad de desarrollo.


## 🔍 Descripción General de la API

La API analiza **direcciones IPv4 privadas** con máscara CIDR.

### 🎯 Funcionalidad principal

- 📥 Recibe una IP en formato CIDR  
  - Ejemplo: `10.23.15.1/16`
- 🔍 Valida que:
  - La IP sea válida
  - La máscara esté presente y sea correcta
- 🏠 Determina si la IP pertenece a un rango privado (RFC1918)
- 📊 Devuelve información detallada de red si es privada
- ⚠️ Informa si la IP no es privada

## 🔗 Diseño del Endpoint

### 📌 Endpoint
```http
POST /api/v1/ip/analyze
```

### 🧠 ¿Por qué POST?
- Procesa un objeto complejo de entrada
- Aplica validación y lógica de negocio
- Permite escalar el payload
- Evita limitaciones de query parameters

## 📤 Respuesta de la API

### ✅ Caso: IP privada válida

{
  "ip": "10.23.15.1/16",
  "is_private": true,
  "ip_class": "A",
  "mask": "255.255.0.0",
  "wildcard": "0.0.255.255",
  "network_address": "10.23.0.0",
  "broadcast_address": "10.23.255.255",
  "host_min": "10.23.0.1",
  "host_max": "10.23.255.254",
  "total_hosts": 65534
}

### ❌ Caso: IP no privada

{
  "ip": "8.8.8.8/24",
  "is_private": false,
  "message": "La IP no es privada"
}

## 🧠 Decisiones Técnicas Relevantes

### 🛡️ Validación en Capas

La validación se implementa en **dos niveles**, siguiendo el principio de **defensa en profundidad**, lo que mejora la seguridad, robustez y mantenibilidad del sistema.

#### 1️⃣ Schema (Pydantic)
Responsable de validar el **contrato de entrada**:

- 📌 Formato **CIDR obligatorio**
- 🔢 Máscara numérica y dentro de rango válido
- ⛔ Rechazo temprano de solicitudes inválidas  
  - Código HTTP: **422 Unprocessable Entity**

Este nivel evita que datos incorrectos avancen hacia la lógica de negocio.

#### 2️⃣ Servicio (Lógica de Negocio)
Responsable de la **validación semántica** y el procesamiento:

- 🌐 Validación lógica de la dirección IP
- 🧮 Manejo de errores durante cálculos de red
- ⚠️ Control de excepciones de negocio

Este enfoque garantiza que solo datos válidos y coherentes sean procesados.

---

### 🌐 Uso Correcto de Códigos HTTP

La API utiliza códigos HTTP de forma consistente y semántica:

| Código | Uso |
|------|-----|
| **422 Unprocessable Entity** | Errores de validación del contrato (schema) |
| **400 Bad Request** | Errores de formato o lógica detectados en el servicio |
| **404 / 405 / 500** | Manejados mediante handlers globales |

Esto proporciona **claridad**, **previsibilidad** y una mejor experiencia para el consumidor de la API.

---

## 🏗️ Arquitectura del Proyecto

La aplicación está organizada siguiendo una **arquitectura limpia y desacoplada**, facilitando la escalabilidad y el mantenimiento.

### 📂 Separación de responsabilidades

```text
├── routers   → Definición de endpoints
├── schemas   → Contratos y validaciones
├── services  → Lógica de negocio
├── utils     → Cálculos de red
└── core      → Configuración transversal y handlers globales
```

## 🌍 CORS

La API incluye configuración de **CORS (Cross-Origin Resource Sharing)**, lo que permite que sea consumida por un frontend desarrollado en **HTML, CSS y JavaScript** sin restricciones impuestas por el navegador.

Esto deja la API preparada para:

- 🌐 Aplicaciones web
- 📊 Dashboards
- 🎓 Herramientas educativas
- 🛠️ Herramientas técnicas

La configuración de CORS garantiza una integración fluida entre frontend y backend, manteniendo la seguridad y flexibilidad necesarias para entornos modernos.


## 🏁 Conclusión

Esta API demuestra cómo aplicar **buenas prácticas de backend moderno** utilizando **FastAPI**:

- ✅ Contratos claros
- 🔒 Validación robusta
- 🧱 Arquitectura escalable
- ⚠️ Manejo profesional de errores
- 🔗 Preparación para consumo por frontend

### 🚀 Posibles ampliaciones futuras

El proyecto puede ampliarse fácilmente para incluir:

- 🧪 Tests automatizados
- 🔐 Autenticación
- 🚦 Rate limiting
- 🔄 Versionado de API
- 🐳 Despliegue en contenedores

##### Observación: para reconstruir el ambiente de Backend, generar el entorno virtual con "python -m venv env" y luego instalar las dependencias desde el archivo requirements.txt

<img width="697" height="390" alt="1" src="https://github.com/user-attachments/assets/6ce1c877-a960-46fa-9300-3eb1f01a92bc" />

<img width="677" height="744" alt="2" src="https://github.com/user-attachments/assets/eac7bb4b-f9ba-45fe-8602-ca0eca580c6a" />

<img width="681" height="953" alt="3" src="https://github.com/user-attachments/assets/cb7520fa-bbc6-49ad-b4e7-736c776cb442" />

