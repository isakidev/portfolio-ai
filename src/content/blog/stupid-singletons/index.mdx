---
title: "STUPID - Singleton"
description: "Conoce por qué el uso indiscriminado de Singletons puede generar dependencias ocultas, acoplamiento global y dificultar las pruebas."
date: 2026-12-02
tags: ["anti-patron", "code-smell", "clean-code"]
draft: false
---

## Introducción

Un **Singleton** es un patrón que garantiza que una clase tenga una única instancia durante la ejecución de una aplicación y expone un punto global para acceder a ella.

Dentro del acrónimo **STUPID**, la **S** hace referencia a este anti-patrón cuando se utiliza de forma indiscriminada. El problema no es la existencia de una instancia única, sino el acceso global que permite a cualquier parte del sistema obtenerla sin declarar explícitamente la dependencia.

## ¿Cómo identificarlo?

Algunas señales comunes para reconocer este anti-patrón son:

- Llamadas repetidas a `getInstance()` desde distintas clases o módulos.
- Clases que crean o buscan sus propias dependencias en lugar de recibirlas.
- Dificultad para entender qué dependencias necesita una clase sin leer su implementación.
- Estado compartido que afecta el comportamiento de módulos no relacionados.
- Pruebas que fallan o se vuelven frágiles porque el estado persiste entre casos.

## ¿Por qué es un problema?

El uso indiscriminado de Singletons genera varios problemas en el desarrollo:

- **Dependencias ocultas:** la API de la clase no muestra qué necesita realmente para funcionar.
- **Acoplamiento global:** cualquier cambio en la instancia compartida puede afectar a múltiples partes del sistema.
- **Dificultad para testear:** es complicado reemplazar la instancia por un mock o reiniciar el estado entre pruebas.
- **Menor flexibilidad:** cambiar la implementación, configuración o ciclo de vida del objeto se vuelve más costoso.
- **Violación de principios de diseño:** suele mezclar responsabilidades y depender de implementaciones concretas.

## Ejemplo práctico

### 1. Implementación problemática

En este ejemplo, `UserService` obtiene el logger directamente desde el Singleton.

```typescript title="logger.ts"
class Logger {
  private static instance: Logger;
  private logs: string[] = [];

  static getInstance(): Logger {
    if (!Logger.instance) {
      Logger.instance = new Logger();
    }

    return Logger.instance;
  }

  log(message: string): void {
    this.logs.push(message);
    console.log(message);
  }

  getLogs(): string[] {
    return this.logs;
  }
}
```

```typescript title="user.service.ts"
class UserService {
  createUser(name: string): void {
    Logger.getInstance().log(`Creating user: ${name}`);
  }
}
```

```typescript title="user.service.test.ts"
test("UserService create user", () => {
  const service = new UserService();

  service.createUser("John Doe");

  expect(Logger.getInstance().getLogs()).toContain("Creating user: John Doe");
});
```

### 2. ¿Qué problemas presenta?

Este código presenta varios problemas:

- `UserService` depende de `Logger`, pero esa dependencia no aparece en su constructor.
- Cualquier módulo puede modificar o depender del estado global del logger.
- La prueba depende de la instancia real y puede verse afectada por logs generados en otros tests.
- Si se necesita un logger diferente en desarrollo, pruebas o producción, el cambio es más difícil de controlar.

## ¿Cómo evitarlo?

La alternativa más habitual es usar **inyección de dependencias**. En lugar de que la clase busque su dependencia, la recibe explícitamente.

```typescript title="logger.ts"
interface Logger {
  log(message: string): void;
}
```

```typescript title="user.service.ts"
class UserService {
  constructor(private logger: Logger) {}

  createUser(name: string): void {
    this.logger.log(`Creating user: ${name}`);
  }
}
```

```typescript title="user.service.test.ts"
test("UserService create user", () => {
  const mockLogger = { log: jest.fn() };
  const service = new UserService(mockLogger);

  service.createUser("John Doe");

  expect(mockLogger.log).toHaveBeenCalledWith("Creating user: John Doe");
});
```

Con este enfoque, la dependencia es visible, el acoplamiento se reduce y las pruebas pueden aislar el comportamiento fácilmente.

## ¿Cuándo puede aparecer?

Este anti-patrón suele aparecer en contextos como:

- Cuando se necesita compartir rápidamente un recurso como logger, configuración o conexión.
- En bases de código donde no existe una estrategia clara de gestión de dependencias.
- Cuando se prioriza la comodidad de acceso global por sobre la claridad del diseño.
- En aplicaciones que crecen y comienzan a reutilizar la misma instancia desde muchos módulos.

## Lo que debes recordar

- **Idea fundamental:** un Singleton garantiza una única instancia, pero no debería implicar acceso global indiscriminado.
- **Problema principal:** genera dependencias ocultas, acoplamiento global y dificultades para testear.
- **Alternativa recomendada:** declarar las dependencias explícitamente, preferiblemente mediante inyección de dependencias.

## Referencias

- [Refactoring Guru - Singleton](https://refactoring.guru/design-patterns/singleton)
