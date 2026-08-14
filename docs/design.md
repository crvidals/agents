# AGIL Workflow Orchestrator — Diseño

## 1. Objetivo

El objetivo del sistema es automatizar las acciones manuales que actualmente realizan los equipos comerciales entre la configuración inicial de un comercio y el momento en que alcanza un volumen estable de pedidos.

La solución propuesta utiliza un **Workflow Orchestrator** que coordina cinco agentes especializados:

1. **Onboarding Agent**: valida que la configuración inicial del comercio esté completa.
2. **Catálogo Agent**: revisa la calidad y completitud del menú/catálogo.
3. **Technical Configuration Agent**: verifica que las integraciones técnicas necesarias estén correctamente configuradas.
4. **Testing Agent**: ejecuta un pedido simulado end-to-end para validar el funcionamiento del comercio.
5. **Reporting Agent**: consolida los resultados y genera un resumen del estado del comercio.

El prototipo implementado demuestra el flujo utilizando únicamente dos agentes: **Onboarding** y **Technical Configuration**, utilizando repositorios mock y datos de un comercio ficticio.

---

## 2. Arquitectura propuesta

El flujo es coordinado por un **Workflow Orchestrator**, responsable de ejecutar los agentes en un orden definido y consolidar sus resultados.

```text
                    Workflow Orchestrator
                            |
          +-----------------+-----------------+
          |                 |                 |
     Onboarding         Catálogo        Technical Config
          |                 |                 |
          +-----------------+-----------------+
                            |
                         Testing
                            |
                         Reporting
                            |
                     Workflow Result