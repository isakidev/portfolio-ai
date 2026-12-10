---
title: "STUPID - Tight Coupling"
description: "Descubre cómo el acoplamiento estrecho convierte el código en un sistema frágil y qué alternativas permiten reducirlo."
date: 2026-12-02
tags: ["anti-patron", "code-smell", "clean-code"]
draft: false
---

## Introducción

**Tight Coupling**, o acoplamiento estrecho, ocurre cuando un componente depende demasiado de los detalles internos o de la implementación concreta de otro.

Dentro del acrónimo **STUPID**, la **T** representa este problema. Aunque los componentes necesitan colaborar entre sí, el acoplamiento excesivo hace que el sistema sea rígido: un cambio en una parte puede provocar efectos en cadena en otras.

## ¿Cómo identificarlo?

Algunas señales comunes para reconocer este anti-patrón son:

- Una clase crea sus propias dependencias con `new` en lugar de recibirlas.
- El código depende de implementaciones concretas en vez de interfaces o contratos.
- Cambiar una base de datos, API o servicio requiere modificar muchas clases.
- Las pruebas necesitan configuraciones complejas porque no es fácil reemplazar dependencias.
- Una clase conoce demasiados detalles internos de otra.

## ¿Por qué es un problema?

El acoplamiento estrecho afecta directamente la calidad y evolución del software:

- **Fragilidad:** un cambio pequeño puede romper otras partes del sistema.
- **Baja testabilidad:** resulta difícil aislar una clase para probarla con mocks o dobles de prueba.
- **Menor flexibilidad:** cambiar una implementación concreta implica modificar el código que depende de ella.
- **Mantenimiento costoso:** el conocimiento queda distribuido en dependencias rígidas.
- **Violación del Dependency Inversion Principle:** los módulos de alto nivel terminan dependiendo de detalles de bajo nivel.

## Ejemplo práctico

### 1. Implementación problemática

En este ejemplo, `OrderManager` depende directamente de implementaciones concretas.

```typescript title="order-manager.ts"
class OrderManager {
  constructor(
    private database: MySQLDatabase,
    private emailSender: GmailSender,
    private paymentGateway: StripeGateway,
  ) {}

  async placeOrder(amount: number, email: string): Promise<void> {
    const paid = await this.paymentGateway.process(amount);

    if (!paid) {
      throw new Error("Payment failed");
    }

    await this.database.saveOrder({ amount, email });
    await this.emailSender.send(
      email,
      "Order confirmed",
      "Your order is ready.",
    );
  }
}
```

### 2. ¿Qué problemas presenta?

Esta implementación tiene varios problemas:

- `OrderManager` está atado a MySQL, Gmail y Stripe, aunque su responsabilidad principal es coordinar el proceso de la orden.
- Cambiar el proveedor de correo o la pasarela de pago obliga a modificar la clase.
- Las pruebas unitarias necesitan depender de implementaciones reales o crear mocks complejos.
- La clase conoce detalles de infraestructura que no deberían ser parte de la lógica de negocio.

## ¿Cómo evitarlo?

Una mejor alternativa es depender de **abstracciones** e inyectar las dependencias desde fuera.

```typescript title="contracts.ts"
interface OrderRepository {
  saveOrder(order: { amount: number; email: string }): Promise<void>;
}

interface EmailService {
  send(to: string, subject: string, body: string): Promise<void>;
}

interface PaymentGateway {
  process(amount: number): Promise<boolean>;
}
```

```typescript title="order-manager.ts"
class OrderManager {
  constructor(
    private orderRepository: OrderRepository,
    private emailService: EmailService,
    private paymentGateway: PaymentGateway,
  ) {}

  async placeOrder(amount: number, email: string): Promise<void> {
    const paid = await this.paymentGateway.process(amount);

    if (!paid) {
      throw new Error("Payment failed");
    }

    await this.orderRepository.saveOrder({ amount, email });
    await this.emailService.send(
      email,
      "Order confirmed",
      "Your order is ready.",
    );
  }
}
```

```typescript title="order-manager.test.ts"
test("OrderManager should process order", async () => {
  const mockRepository = { saveOrder: jest.fn().mockResolvedValue(undefined) };
  const mockEmailService = { send: jest.fn().mockResolvedValue(undefined) };
  const mockPaymentGateway = { process: jest.fn().mockResolvedValue(true) };

  const orderManager = new OrderManager(
    mockRepository,
    mockEmailService,
    mockPaymentGateway,
  );

  await orderManager.placeOrder(100, "user@example.com");

  expect(mockPaymentGateway.process).toHaveBeenCalledWith(100);
  expect(mockRepository.saveOrder).toHaveBeenCalled();
  expect(mockEmailService.send).toHaveBeenCalled();
});
```

De esta forma, `OrderManager` depende de contratos claros y puede trabajar con distintas implementaciones sin cambiar su lógica.

## ¿Cuándo puede aparecer?

Este anti-patrón suele aparecer en contextos como:

- Cuando se prioriza una implementación rápida y se crean dependencias directamente dentro de las clases.
- En código que crece sin una separación clara entre lógica de negocio e infraestructura.
- Cuando se integran servicios externos sin definir contratos o adaptadores.
- En sistemas donde cambiar una herramienta o proveedor no se consideró desde el diseño inicial.

## Lo que debes recordar

- **Idea fundamental:** los componentes deben colaborar sin quedar atados a detalles internos de otros.
- **Problema principal:** el acoplamiento estrecho vuelve el código frágil, difícil de probar y costoso de modificar.
- **Alternativa recomendada:** depender de abstracciones, inyectar dependencias y separar responsabilidades.

## Referencias

- [Devtalles - Principios SOLID y Clean Code](https://cursos.devtalles.com/courses/solid-clean-code)
