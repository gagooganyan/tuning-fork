# ![Tuning Fork — One standard. Every project.](../assets/banner.svg)

[English](../README.md) · [Русский](README.ru.md) · **Español** · [简体中文](README.zh-CN.md)

Tuning Fork es una habilidad para agentes de programación. Ayuda al agente a vincular cada cambio con el requisito que lo motivó y a indicar qué pruebas respaldan el resultado. El alcance de la revisión depende de las consecuencias de un posible fallo.

## Instalación en un proyecto

[Sitio web y demo](https://gagooganyan.github.io/tuning-fork/) · [Comparación](results.md)

Para Codex, comprueba si ya existe una copia y ejecuta este comando desde la raíz de tu proyecto.

```sh
npx skills@1.11.0 add gagooganyan/tuning-fork --skill tuning-fork --agent codex --copy
```

La versión indicada corresponde a la [CLI externa de Skills](https://skills.sh/docs/faq). Descarga la versión actual de la habilidad desde GitHub y escribe `skills-lock.json`. Abre una nueva sesión de Codex y prueba el ejemplo de abajo.

### Alternativa · Instalar desde el archivo

1. Descarga y descomprime la [versión v0.1.0](https://github.com/gagooganyan/tuning-fork/releases/tag/v0.1.0). Abre una terminal en la raíz de la carpeta extraída.
2. El instalador requiere Node.js 24.2 o posterior. No hace falta instalar paquetes de npm. Sustituye `../my-project` por la ruta a la raíz de un repositorio existente.
3. El primer comando muestra qué se instalaría para Codex. Comprueba la ruta de destino antes de ejecutar el segundo.

```sh
node scripts/install.mjs --agent codex --target ../my-project --dry-run
node scripts/install.mjs --agent codex --target ../my-project
```

Para usar otro agente, sustituye `codex` por `claude`, `copilot`, `cursor`, `gemini` u `opencode`. La [guía de agentes](agents.md) explica dónde busca cada uno las habilidades y cómo activarlas.

**Instalación manual para Codex.** Copia la carpeta `skills/tuning-fork` completa al directorio `.agents/skills/` del proyecto. Comprueba que el archivo principal quede en `.agents/skills/tuning-fork/SKILL.md`.

**Actualización.** El instalador `scripts/install.mjs` no sobrescribe archivos con cambios locales. Si las versiones difieren, compáralas antes de reemplazar los archivos.

## Primera consulta

Abre el proyecto en Codex e inicia una conversación nueva. Las [instrucciones compartidas](../skills/tuning-fork/SKILL.md) están en inglés. Puedes pedir la respuesta en el idioma que prefieras.

> Usa `$tuning-fork` y responde en español. Al pasar a la segunda página del catálogo, se pierde el filtro de precio. Reproduce el fallo con una prueba, corrígelo y comprueba que los demás filtros sigan funcionando. Indica qué pruebas pasaron y qué queda por verificar.

## Niveles de revisión

| Nivel | Ejemplo | Qué revisa el agente |
|---|---|---|
| **Basic** | Corregir el texto de un botón | El texto y cómo se ve en pantalla |
| **Professional** | Conservar los filtros al cambiar de página | El recorrido desde la interfaz hasta la API, posibles regresiones y cómo revertir el cambio |
| **Critical** | Cambiar permisos de acceso | Quién puede entrar, a quién se le deniega el acceso y qué revisión independiente se requiere antes del despliegue |

La habilidad orienta al agente. Instalarla no inicia una auditoría, no bloquea la integración de cambios ni autoriza un despliegue. Configura los controles obligatorios en el repositorio y en el sistema de integración continua.

[Licencia](../LICENSE)
