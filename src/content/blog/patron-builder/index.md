---
title: "Patrón Builder"
description: "Aprende cómo construir objetos complejos paso a paso utilizando el patrón Builder."
date: 2026-12-02
tags: ["patron-de-diseno", "patron-creacional"]
draft: false
---

## Introducción

**Builder** es un patrón de diseño creacional que permite construir objetos complejos paso a paso, separando el proceso de construcción del objeto que finalmente se obtiene.

Su propósito es simplificar la creación de objetos que tienen muchas propiedades, configuraciones o parámetros opcionales, evitando constructores demasiado grandes y difíciles de mantener.

## ¿Qué problema resuelve?

Imaginemos que necesitamos crear usuarios en una aplicación. Todos deben tener nombre y correo electrónico, pero algunos también pueden incluir edad, rol, dirección u otras propiedades.

Una primera solución podría ser utilizar un constructor con múltiples parámetros:

```typescript title="user.ts"
class User {
  constructor(
    public name: string,
    public email: string,
    public age?: number,
    public role?: string,
    public address?: string,
  ) {}
}

const user = new User("Gaspar", "gaspar@example.com", 25, "admin");
```

Aunque funciona, este enfoque puede volverse difícil de mantener a medida que aumenta la cantidad de propiedades.

Además, cuando existen muchos parámetros opcionales, resulta menos evidente qué representa cada argumento al momento de crear una instancia.

**¿Qué ocurre si necesitamos agregar más propiedades o crear diferentes configuraciones de un mismo objeto?**

Podríamos terminar modificando constantemente el constructor y haciendo que su utilización sea cada vez menos clara.

## ¿Cómo funciona Builder?

Builder propone trasladar la responsabilidad de construir el objeto a una clase independiente: el **Builder**.

En lugar de pasar todos los parámetros al constructor, se proporcionan métodos para configurar las propiedades progresivamente.

Generalmente, cada método devuelve la propia instancia del Builder (`this`), lo que permite encadenar llamadas mediante _method chaining_.

Finalmente, se utiliza un método `build()` para validar y obtener el objeto terminado.

### Flujo de construcción

1. **Crear:** instanciar el Builder.
2. **Configurar:** establecer las propiedades mediante sus métodos.
3. **Construir:** ejecutar `build()` para obtener el objeto final.

```mermaid title="Flujo de construcción"
flowchart TD
    A["Cliente"] --> B["new UserBuilder()"]
    B --> C["setName()"]
    C --> D["setEmail()"]
    D --> E["setAge()"]
    E --> F["setRole()"]
    F --> G["build()"]
    G --> H["Usuario construido"]

    style A fill:#64748b,color:#fff
    style H fill:#166534,color:#fff
```

## Ejemplo práctico

Vamos a implementar el mismo ejemplo anterior utilizando.

El objetivo es crear usuarios con diferentes configuraciones sin necesidad de modificar un constructor cada vez que agregamos una propiedad.

### 1. Definir el objeto

Primero, definimos la estructura del usuario que queremos construir.

```typescript title="user.ts"
interface User {
  name: string;
  email: string;
  age?: number;
  role?: string;
}
```

En este caso, `name` y `email` son propiedades obligatorias, mientras que `age` y `role` son opcionales.

### 2. Implementar el Builder

Creamos una clase `UserBuilder` que se encargará de construir el usuario.

```typescript title="user-builder.ts"
class UserBuilder {
  private user: Partial<User> = {};

  setName(name: string): this {
    this.user.name = name;
    return this;
  }

  setEmail(email: string): this {
    this.user.email = email;
    return this;
  }

  setAge(age: number): this {
    this.user.age = age;
    return this;
  }

  setRole(role: string): this {
    this.user.role = role;
    return this;
  }

  build(): User {
    if (!this.user.name || !this.user.email) {
      throw new Error("Name and email are required");
    }

    return { ...this.user } as User;
  }
}
```

**Algunos detalles importantes de la implementación:**

- `Partial<User>` permite trabajar inicialmente con un objeto cuyas propiedades son opcionales. Esto es útil porque el usuario se construye progresivamente.
- `this` como tipo de retorno permite devolver la misma instancia del Builder y encadenar métodos.
- `build()` valida que las propiedades obligatorias estén presentes antes de devolver el objeto.
- `{ ...this.user }` crea una copia del objeto interno para evitar exponer directamente su referencia.

### 3. Utilizar el Builder

Una vez implementado, podemos construir usuarios de diferentes maneras:

```typescript title="main.ts"
const user = new UserBuilder()
  .setName("Gaspar")
  .setEmail("gaspar@example.com")
  .setAge(25)
  .setRole("admin")
  .build();
```

También podemos crear un usuario con una configuración más sencilla:

```typescript title="main.ts"
const anotherUser = new UserBuilder()
  .setName("Juan")
  .setEmail("juan@example.com")
  .build();
```

En ambos casos obtenemos un objeto `User` válido, pero con diferentes propiedades opcionales.

**La principal ventaja es que podemos configurar únicamente las propiedades que necesitamos, manteniendo una construcción clara y legible.**

## ¿Cuándo utilizarlo?

Builder resulta especialmente útil cuando:

- Necesitamos construir objetos con muchas propiedades opcionales.
- Existen diferentes configuraciones posibles de un mismo objeto.
- Queremos evitar constructores con demasiados parámetros.
- El proceso de construcción requiere varios pasos o validaciones.
- Necesitamos que la creación de objetos sea más expresiva y fácil de mantener.

**¿Cuándo no utilizarlo?**

No todos los objetos necesitan un Builder. Para estructuras pequeñas y sencillas, un objeto literal o un constructor convencional pueden ser suficientes.

Introducir este patrón cuando no existe una complejidad real puede agregar código innecesario.

## Ventajas y desventajas

### Ventajas

- **Legibilidad:** permite configurar propiedades mediante métodos descriptivos.
- **Flexibilidad:** facilita la creación de diferentes configuraciones de un mismo objeto.
- **Mantenibilidad:** evita constructores con demasiados parámetros.
- **Validación:** permite controlar que el objeto cumpla ciertos requisitos antes de construirlo.

### Desventajas

- **Complejidad adicional:** introduce clases y métodos que deben mantenerse.
- **Código repetitivo:** requiere definir métodos para configurar las propiedades.
- **Uso innecesario:** puede ser excesivo para objetos pequeños y sencillos.

## Lo que debes recordar

- Builder pertenece a los **patrones creacionales**.
- Separa la construcción de un objeto de su representación final.
- Permite construir objetos progresivamente mediante métodos de configuración.
- Utiliza normalmente `this` para implementar _method chaining_.
- El método `build()` permite validar y obtener el objeto terminado.
- Es especialmente útil cuando existen muchas propiedades opcionales o diferentes configuraciones.
- No todos los objetos necesitan un Builder.

## Referencias

- [Refactoring Guru - Builder](https://refactoring.guru/design-patterns/builder)
- [Devtalles - Patrones de Diseño: Soluciones prácticas y eficientes](https://cursos.devtalles.com/courses/patrones-diseno)
