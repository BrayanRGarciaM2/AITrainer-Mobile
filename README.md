# AITrainer-Mobile

**React Native con TypeScript** · AITrainer local desarrollado con IA · Fase de especificación y pruebas, sin aplicación implementada.

[Especificación SDD de referencia](https://github.com/BrayanRGarciaM2/AITrainer/tree/fecf8650d16399421887c2ac3e97324339a942c2/docs/front/specs) · [Historias y criterios actuales](https://github.com/BrayanRGarciaM2/AITrainer/blob/main/docs/front/Historias.md)

## Preparación

Con Node 24.12 o posterior de la serie 24 y pnpm 11.25.0, ejecutar `pnpm install --frozen-lockfile` y `pnpm check`. Esto comprueba TypeScript, los manifiestos de escenarios y el presupuesto de acciones de los recorridos. Las dependencias de la aplicación se añadirán cuando se implemente el cliente.

## BDD y pruebas de extremo a extremo

Cada archivo de [Gherkin](e2e/features) deriva de la subespecificación enlazada en su cabecera. El ejecutor lee el AST y usa el identificador junto con [los recorridos](e2e/routes.ts) como vínculo entre los pasos y el controlador. Las etiquetas de historia y escenario son internas. Los 30 casos `@recorrido` inician una comprobación de la ruta visible principal. Los 276 `@pendiente` se informan como TODO. Quedan pendientes las variantes y las comprobaciones de persistencia, tiempos, permisos y accesibilidad completa. Una coincidencia de textos aislada no demuestra un criterio completo.

Instalar Maestro y una compilación de pruebas de React Native con identificador terminado en `.e2e` en un emulador, simulador o dispositivo de pruebas. Ejecutar `E2E_APP_ID=com.aitrainer.e2e pnpm test:e2e` sustituyendo el identificador por el instalado. Para varios dispositivos establecer `MAESTRO_DEVICE`. Ejecutar en Android e iOS por separado. El cliente de pruebas debe procesar el argumento de inicio `fixture`. Los comandos YAML de Maestro se generan en un directorio temporal. La validación de YAML no ejecuta el simulador.

Para una prueba individual, con el entorno ya configurado, ejecutar `node --test --test-name-pattern=E2E-12-F06 e2e/scenarios.test.ts`. Sin la aplicación o su dirección, los recorridos conectados salen con error de precondición. No usar el prototipo ni datos personales. Nunca incluir inicialización de pruebas en la distribución pública.

### Contrato de prueba

La clave de cada escenario prepara, con datos sintéticos, la pantalla de origen y el estado del Dado. Reiniciar el almacén aislado antes de la carga. La clave no puede inyectar resultados ni mensajes de éxito. Para `extend-rest` congelar el reloj con 90 s de 120 s restantes y para `warm-clock` avanzar exactamente un segundo al iniciar. En `authorized-folder` usar el diálogo de permiso de prueba. Las integraciones reales se verifican aparte. Los textos de los controles siguen la maqueta en español y se deben revisar junto a los criterios cuando cambien.

## Paquetes privados

- [`@aitrainer/mobile-presentation`](packages/presentation/package.json) · Presenta la información del entrenamiento, recoge las acciones de la persona y comunica el resultado.
- [`@aitrainer/mobile-application`](packages/application/package.json) · Coordina las acciones de cada historia, solicita decisiones al dominio y gestiona los recursos locales necesarios.
- [`@aitrainer/mobile-domain`](packages/domain/package.json) · Determina las reglas del ciclo, las sesiones, el tiempo, el progreso, el intercambio de datos y la preparación muscular.
- [`@aitrainer/mobile-local`](packages/local/package.json) · Proporciona almacenamiento, acceso a archivos, capacidades del dispositivo y datos del atlas corporal.
