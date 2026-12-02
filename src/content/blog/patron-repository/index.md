---
title: "Patrón Repository"
description: "Aprende a desacoplar tu lógica de negocio de la persistencia de datos utilizando el patrón Repository."
date: 2026-12-02
tags: ["patron-de-diseno", "patron-arquitectonico"]
draft: false
---

## Introducción

**Repository** es un patrón de diseño que abstrae el acceso a los datos, actuando como un mediador entre la **lógica de negocio** y la **capa de persistencia**.

Su propósito es que el dominio trabaje con una interfaz clara para consultar o guardar información, sin depender de detalles técnicos como el ORM, la base de datos o la fuente de datos concreta.

## ¿Qué problema resuelve?

Imaginemos un servicio de usuarios que necesita crear usuarios y buscarlos por correo electrónico. Una implementación directa podría hablar con la base de datos dentro de la propia lógica de negocio:

```typescript title="user.service.ts"
class UserService {
  async createUser(data: { name: string; email: string }) {
    const existingUser = await prisma.user.findUnique({
      where: { email: data.email },
    });

    if (existingUser) {
      throw new Error("The email is already registered");
    }

    return await prisma.user.create({ data });
  }
}
```

Aunque funciona, este enfoque acopla el servicio a Prisma y a la estructura de persistencia. Si mañana cambias de ORM, de base de datos o necesitas probar la lógica sin una base de datos real, tendrás que modificar o simular partes que no deberían ser responsabilidad del servicio.

**¿Qué ocurre cuando la lógica de negocio empieza a conocer demasiados detalles de infraestructura?**

El código se vuelve más difícil de mantener, probar y evolucionar.

## ¿Cómo funciona Repository?

Repository propone definir un **contrato** para el acceso a datos y luego crear implementaciones concretas que cumplan ese contrato.

La lógica de negocio depende de la abstracción, no de la implementación. Esto permite cambiar la fuente de datos o usar un repositorio simulado en pruebas sin modificar el servicio.

### Flujo de acceso a datos

1. **Definir:** crear una interfaz con las operaciones que necesita el dominio.
2. **Implementar:** crear una clase concreta que hable con la base de datos o fuente de datos.
3. **Inyectar:** pasar el repositorio al servicio o caso de uso.
4. **Usar:** ejecutar la lógica de negocio a través del contrato del repositorio.

```mermaid
flowchart TD
    A["Servicio / Lógica de negocio"] --> B["UserRepository (contrato)"]
    B --> C["PrismaUserRepository"]
    B --> D["MockUserRepository"]
    C --> E["Base de datos"]
    D --> F["Memoria / Tests"]

    style A fill:#64748b,color:#fff
    style B fill:#1d4ed8,color:#fff
    style E fill:#166534,color:#fff
    style F fill:#166534,color:#fff
```

## Ejemplo práctico

Vamos a implementar un repositorio de usuarios. El objetivo es que el servicio pueda crear y consultar usuarios sin conocer si los datos vienen de Prisma, otra base de datos o un mock en memoria.

### 1. Definir el contrato

Primero definimos el modelo, el DTO y la interfaz del repositorio.

```typescript title="user.repository.ts"
export interface User {
  id: string;
  name: string;
  email: string;
}

export interface CreateUserDto {
  name: string;
  email: string;
}

export interface UserRepository {
  create(userData: CreateUserDto): Promise<User>;
  findById(id: string): Promise<User | null>;
  findByEmail(email: string): Promise<User | null>;
}
```

La interfaz representa las operaciones que el dominio necesita. No expone detalles de SQL, Prisma ni de la tecnología de persistencia.

### 2. Implementar el repositorio concreto

Después creamos una implementación que cumple el contrato. En este ejemplo usamos Prisma.

```typescript title="prisma-user.repository.ts"
import { PrismaClient } from "@prisma/client";
import { UserRepository, User, CreateUserDto } from "./user.repository";

const prisma = new PrismaClient();

export class PrismaUserRepository implements UserRepository {
  async create(userData: CreateUserDto): Promise<User> {
    return await prisma.user.create({
      data: userData,
    });
  }

  async findById(id: string): Promise<User | null> {
    return await prisma.user.findUnique({
      where: { id },
    });
  }

  async findByEmail(email: string): Promise<User | null> {
    return await prisma.user.findUnique({
      where: { email },
    });
  }
}
```

Si en el futuro decides cambiar la implementación, puedes crear otra clase que implemente `UserRepository` sin modificar la lógica de negocio.

### 3. Usar el repositorio en la lógica de negocio

El servicio recibe el repositorio por dependencia y trabaja únicamente con el contrato.

```typescript title="user.service.ts"
import { UserRepository, User, CreateUserDto } from "./user.repository";

export class UserService {
  constructor(private readonly userRepository: UserRepository) {}

  async createUser(userData: CreateUserDto): Promise<User> {
    const existingUser = await this.userRepository.findByEmail(userData.email);

    if (existingUser) {
      throw new Error("The email is already registered");
    }

    return await this.userRepository.create(userData);
  }

  async getUserById(id: string): Promise<User> {
    const user = await this.userRepository.findById(id);

    if (!user) {
      throw new Error("User not found");
    }

    return user;
  }
}
```

La validación y las reglas de negocio permanecen en el servicio, mientras que el acceso a datos queda encapsulado en el repositorio.

### 4. Inyectar la dependencia

En el punto de configuración de la aplicación se decide qué implementación utilizar.

```typescript title="main.ts"
import { PrismaUserRepository } from "./prisma-user.repository";
import { UserService } from "./user.service";

async function main() {
  const userRepository = new PrismaUserRepository();
  const userService = new UserService(userRepository);

  try {
    const newUser = await userService.createUser({
      name: "John Doe",
      email: "john@example.com",
    });

    console.log("User created:", newUser);
  } catch (error) {
    console.error("Error:", error.message);
  }
}

main();
```

### 5. Probar con un repositorio mock

Una ventaja importante del patrón es la facilidad para crear implementaciones en memoria durante las pruebas.

```typescript title="mock-user.repository.ts"
import { UserRepository, User, CreateUserDto } from "./user.repository";

export class MockUserRepository implements UserRepository {
  private users: User[] = [];
  private nextId = 1;

  async create(userData: CreateUserDto): Promise<User> {
    const newUser: User = {
      id: this.nextId.toString(),
      ...userData,
    };

    this.users.push(newUser);
    this.nextId++;

    return newUser;
  }

  async findById(id: string): Promise<User | null> {
    return this.users.find((user) => user.id === id) || null;
  }

  async findByEmail(email: string): Promise<User | null> {
    return this.users.find((user) => user.email === email) || null;
  }

  clear(): void {
    this.users = [];
    this.nextId = 1;
  }
}
```

Con este mock, las pruebas del servicio pueden ejecutarse sin depender de una base de datos real.

```typescript title="user.service.test.ts"
import { UserService } from "./user.service";
import { MockUserRepository } from "./mock-user.repository";

describe("UserService", () => {
  let userService: UserService;
  let mockRepository: MockUserRepository;

  beforeEach(() => {
    mockRepository = new MockUserRepository();
    userService = new UserService(mockRepository);
  });

  it("should create a user successfully", async () => {
    const userData = {
      name: "Test User",
      email: "test@example.com",
    };

    const result = await userService.createUser(userData);

    expect(result).toEqual({
      id: "1",
      ...userData,
    });
  });

  it("should throw an error if the email already exists", async () => {
    const userData = {
      name: "Test User",
      email: "test@example.com",
    };

    await userService.createUser(userData);

    await expect(userService.createUser(userData)).rejects.toThrow(
      "The email is already registered",
    );
  });
});
```

## ¿Cuándo utilizarlo?

Repository resulta especialmente útil cuando:

- Quieres desacoplar la lógica de negocio de la persistencia.
- Necesitas facilitar pruebas unitarias con implementaciones mock o en memoria.
- Existe la posibilidad de cambiar la fuente de datos o el ORM.
- Quieres centralizar y delimitar las operaciones de acceso a datos del dominio.

**¿Cuándo no utilizarlo?**

No siempre es necesario. Para aplicaciones pequeñas, prototipos o CRUDs muy simples, agregar repositorios e interfaces adicionales puede ser sobreingeniería. También conviene evitar repositorios genéricos que no reflejen las necesidades reales del dominio.

```typescript title="generic-repository.ts"
// Evita abstracciones demasiado genéricas si no aportan valor real
interface BaseRepository<T> {
  create(data: Partial<T>): Promise<T>;
  findById(id: string): Promise<T | null>;
  findAll(): Promise<T[]>;
  update(id: string, data: Partial<T>): Promise<T>;
  delete(id: string): Promise<void>;
}
```

En su lugar, es preferible definir contratos específicos según las operaciones que el negocio realmente necesita.

## Ventajas y desventajas

### Ventajas

- **Desacoplamiento:** la lógica de negocio no depende de detalles de infraestructura.
- **Testabilidad:** facilita pruebas unitarias mediante mocks o implementaciones en memoria.
- **Flexibilidad:** permite cambiar la implementación de persistencia con menor impacto.
- **Mantenibilidad:** concentra el acceso a datos en componentes con responsabilidades claras.

### Desventajas

- **Más capas:** introduce interfaces y clases adicionales.
- **Sobreingeniería:** puede ser innecesario en proyectos pequeños o simples.
- **Abstracciones incorrectas:** un repositorio genérico o mal diseñado puede ocultar necesidades reales del dominio.

## Lo que debes recordar

- Repository actúa como mediador entre la lógica de negocio y la persistencia.
- El dominio debe depender de un contrato, no de una implementación concreta.
- Las implementaciones concretas encapsulan los detalles del ORM, base de datos o API.
- Facilita el testing al permitir repositorios mock o en memoria.
- Los contratos deben ser específicos del dominio, no genéricos por defecto.
- No todos los proyectos necesitan este nivel de abstracción.

## Referencias

- [Microsoft - Repository Pattern](https://learn.microsoft.com/en-us/dotnet/architecture/microservices/microservice-ddd-cqrs-patterns/infrastructure-persistence-layer-design)
- [Devtalles - Patrones de Diseño: Soluciones prácticas y eficientes](https://cursos.devtalles.com/courses/patrones-diseno)
