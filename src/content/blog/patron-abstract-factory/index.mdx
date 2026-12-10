---
title: "Patrón Abstract Factory"
description: "Aprende a crear familias de objetos relacionados sin acoplarte a sus clases concretas usando Abstract Factory."
date: 2026-12-10
tags: ["patron-de-diseno", "patron-creacional"]
draft: false
---

## Introducción

**Abstract Factory** es un patrón de diseño creacional que proporciona una interfaz para crear familias de objetos relacionados o compatibles, sin especificar sus clases concretas.

Su propósito es asegurar que los objetos que se crean juntos pertenezcan a la misma familia. En lugar de instanciar productos concretos dispersos por el código, el cliente utiliza una fábrica abstracta que encapsula la creación de todos los productos de una variante.

Si en [Patrón Factory Method](/blog/patron-factory-method/) delegábamos la creación de **un** producto a una subclase, Abstract Factory da un paso más: organiza la creación de **varios** productos que deben funcionar entre sí.

## ¿Qué problema resuelve?

Imaginemos un e-commerce que integra distintos proveedores de pago, como Stripe y Mercado Pago. Cada proveedor necesita dos piezas que deben ser compatibles entre sí:

- Un **cliente de cobro** para procesar pagos.
- Un **verificador de webhooks** para validar las notificaciones del proveedor.

Una primera implementación podría crear estas dependencias con condicionales:

```typescript title="checkout-service.ts"
class CheckoutService {
  async checkout(provider: string, amount: number): Promise<void> {
    if (provider === "stripe") {
      const client = new StripePaymentClient();
      const webhook = new StripeWebhookHandler();
      await client.charge(amount);
      webhook.verify("signature", "payload");
    } else if (provider === "mercadopago") {
      const client = new MercadoPagoPaymentClient();
      const webhook = new MercadoPagoWebhookHandler();
      await client.charge(amount);
      webhook.verify("signature", "payload");
    } else {
      throw new Error("Proveedor no soportado");
    }
  }
}
```

Aunque funciona, el código cliente queda acoplado a clases concretas y repite la misma decisión en varios lugares.

El riesgo más importante es la **incompatibilidad**: nada impide crear por error un `StripePaymentClient` con un `MercadoPagoWebhookHandler`. Además, cada nuevo proveedor obliga a modificar el servicio.

**¿Qué ocurre cuando el sistema necesita garantizar que un conjunto completo de objetos pertenezca a la misma variante?**

Los condicionales se multiplican y se vuelve fácil mezclar implementaciones que no fueron diseñadas para trabajar juntas.

## ¿Cómo funciona Abstract Factory?

Abstract Factory propone definir una interfaz de fábrica que declara métodos para crear cada producto de la familia.

Cada fábrica concreta implementa esa interfaz y devuelve productos compatibles entre sí. El cliente solo conoce los **contratos** de los productos y de la fábrica, no las clases concretas.

### Flujo de creación

1. **Definir:** crear interfaces para cada producto de la familia.
2. **Definir la fábrica:** declarar una interfaz con un método de creación por producto.
3. **Implementar familias:** crear una fábrica concreta por cada variante (Stripe, Mercado Pago, etc.).
4. **Usar contratos:** el cliente recibe una fábrica y trabaja con los productos a través de sus interfaces.

```mermaid
flowchart TD
    A["CheckoutService (cliente)"] --> B["PaymentProviderFactory (abstract factory)"]
    B --> C["StripeFactory"]
    B --> D["MercadoPagoFactory"]
    C --> E["StripePaymentClient"]
    C --> F["StripeWebhookHandler"]
    D --> G["MercadoPagoPaymentClient"]
    D --> H["MercadoPagoWebhookHandler"]
    E --> I["PaymentClient (contrato)"]
    G --> I
    F --> J["WebhookHandler (contrato)"]
    H --> J
```

## Ejemplo práctico

Vamos a implementar la integración de pagos usando Abstract Factory.

El objetivo es que el servicio de checkout pueda trabajar con distintos proveedores sin conocer sus clases concretas y garantizando que los productos de cada proveedor sean compatibles.

### 1. Definir los contratos de los productos

Primero definimos las interfaces comunes de cada tipo de producto.

```typescript title="payment-client.ts"
export interface PaymentClient {
  charge(amount: number): Promise<string>;
}
```

```typescript title="webhook-handler.ts"
export interface WebhookHandler {
  verify(signature: string, payload: string): boolean;
}
```

`PaymentClient` representa el cobro y `WebhookHandler` la validación de notificaciones. Son productos distintos, pero pertenecen a la misma familia: el proveedor de pagos.

### 2. Implementar productos concretos

Cada proveedor tiene su propia implementación de ambos contratos.

```typescript title="stripe-payment-client.ts"
import { PaymentClient } from "./payment-client";

export class StripePaymentClient implements PaymentClient {
  async charge(amount: number): Promise<string> {
    console.log(`Cobrando $${amount} con Stripe`);
    return "stripe_tx_123";
  }
}
```

```typescript title="stripe-webhook-handler.ts"
import { WebhookHandler } from "./webhook-handler";

export class StripeWebhookHandler implements WebhookHandler {
  verify(signature: string, payload: string): boolean {
    console.log(`Verificando webhook de Stripe: ${signature}`);
    return signature.length > 0 && payload.length > 0;
  }
}
```

```typescript title="mercado-pago-payment-client.ts"
import { PaymentClient } from "./payment-client";

export class MercadoPagoPaymentClient implements PaymentClient {
  async charge(amount: number): Promise<string> {
    console.log(`Cobrando $${amount} con Mercado Pago`);
    return "mp_tx_456";
  }
}
```

```typescript title="mercado-pago-webhook-handler.ts"
import { WebhookHandler } from "./webhook-handler";

export class MercadoPagoWebhookHandler implements WebhookHandler {
  verify(signature: string, payload: string): boolean {
    console.log(`Verificando webhook de Mercado Pago: ${signature}`);
    return signature.length > 0 && payload.length > 0;
  }
}
```

Cada clase resuelve los detalles de su proveedor, pero todas respetan los contratos que el cliente espera.

### 3. Definir la Abstract Factory

La fábrica abstracta declara un método de creación para cada producto de la familia.

```typescript title="payment-provider-factory.ts"
import { PaymentClient } from "./payment-client";
import { WebhookHandler } from "./webhook-handler";

export interface PaymentProviderFactory {
  createPaymentClient(): PaymentClient;
  createWebhookHandler(): WebhookHandler;
}
```

Esta interfaz es la clave del patrón: obliga a que cada fábrica concreta pueda crear el conjunto completo de productos.

### 4. Implementar fábricas concretas

Cada fábrica concreta crea una familia compatible de productos.

```typescript title="stripe-factory.ts"
import { PaymentProviderFactory } from "./payment-provider-factory";
import { PaymentClient } from "./payment-client";
import { WebhookHandler } from "./webhook-handler";
import { StripePaymentClient } from "./stripe-payment-client";
import { StripeWebhookHandler } from "./stripe-webhook-handler";

export class StripeFactory implements PaymentProviderFactory {
  createPaymentClient(): PaymentClient {
    return new StripePaymentClient();
  }

  createWebhookHandler(): WebhookHandler {
    return new StripeWebhookHandler();
  }
}
```

```typescript title="mercado-pago-factory.ts"
import { PaymentProviderFactory } from "./payment-provider-factory";
import { PaymentClient } from "./payment-client";
import { WebhookHandler } from "./webhook-handler";
import { MercadoPagoPaymentClient } from "./mercado-pago-payment-client";
import { MercadoPagoWebhookHandler } from "./mercado-pago-webhook-handler";

export class MercadoPagoFactory implements PaymentProviderFactory {
  createPaymentClient(): PaymentClient {
    return new MercadoPagoPaymentClient();
  }

  createWebhookHandler(): WebhookHandler {
    return new MercadoPagoWebhookHandler();
  }
}
```

Si el cliente usa `StripeFactory`, obtendrá siempre objetos de Stripe. Si usa `MercadoPagoFactory`, obtendrá objetos de Mercado Pago. La familia queda garantizada.

### 5. Utilizar la fábrica en el cliente

El servicio de checkout depende de la fábrica abstracta y de los contratos de producto.

```typescript title="checkout-service.ts"
import { PaymentProviderFactory } from "./payment-provider-factory";

export class CheckoutService {
  constructor(private factory: PaymentProviderFactory) {}

  async checkout(amount: number): Promise<string> {
    const client = this.factory.createPaymentClient();

    if (amount <= 0) {
      throw new Error("El monto debe ser mayor a cero");
    }

    return client.charge(amount);
  }

  validateWebhook(signature: string, payload: string): boolean {
    const handler = this.factory.createWebhookHandler();
    return handler.verify(signature, payload);
  }
}
```

```typescript title="main.ts"
import { CheckoutService } from "./checkout-service";
import { PaymentProviderFactory } from "./payment-provider-factory";
import { StripeFactory } from "./stripe-factory";
import { MercadoPagoFactory } from "./mercado-pago-factory";

function getFactory(provider: "stripe" | "mercadopago"): PaymentProviderFactory {
  const factories: Record<string, PaymentProviderFactory> = {
    stripe: new StripeFactory(),
    mercadopago: new MercadoPagoFactory(),
  };

  return factories[provider];
}

async function main() {
  const provider = "stripe";
  const factory = getFactory(provider);
  const checkout = new CheckoutService(factory);

  const transactionId = await checkout.checkout(120);
  console.log(`Transacción creada: ${transactionId}`);

  const isValid = checkout.validateWebhook("sig_abc", '{"id":"evt_1"}');
  console.log(`Webhook válido: ${isValid}`);
}

main();
```

La selección del proveedor queda en el borde de la aplicación. `CheckoutService` no conoce clases concretas: solo sabe que la fábrica le entrega productos compatibles.

Este mismo enfoque aplica a otras familias reales, como componentes de UI por tema (botón, input y modal light/dark) o infraestructura por nube (storage y queue para AWS o GCP).

## Diferencia con Factory Method

Abstract Factory y [Factory Method](/blog/patron-factory-method/) están relacionados, pero resuelven problemas de distinto tamaño.

| Aspecto | Factory Method | Abstract Factory |
| --- | --- | --- |
| **Qué crea** | Un producto | Una familia de productos relacionados |
| **Cómo se implementa** | Normalmente por herencia: una subclase redefine el método de creación | Normalmente por composición: el cliente recibe un objeto fábrica |
| **Foco** | Delegar la creación de una variante | Garantizar compatibilidad entre varias variantes |
| **Estructura típica** | Creator con lógica de negocio + factory method | Interfaz de fábrica con varios métodos de creación |
| **Ejemplo** | `NotificationChannel` crea un `Notifier` | `PaymentProviderFactory` crea `PaymentClient` y `WebhookHandler` |

Una forma práctica de decidir:

- Usa **Factory Method** cuando necesitas variar la creación de **un solo producto** y puede convenirte compartir lógica común en el creator.
- Usa **Abstract Factory** cuando necesitas crear **varios productos** que deben pertenecer a la misma familia.

Además, ambos patrones se complementan: los métodos de una Abstract Factory suelen implementarse, en la práctica, como factory methods.

## ¿Cuándo utilizarlo?

Abstract Factory resulta especialmente útil cuando:

- Tu sistema debe trabajar con familias de objetos relacionados.
- Necesitas garantizar que los productos de una misma familia sean compatibles entre sí.
- Quieres desacoplar al cliente de las clases concretas.
- La variante (proveedor, plataforma, tema, región) se decide en configuración o en tiempo de ejecución.

**¿Cuándo no utilizarlo?**

Si solo hay un producto o no existe una familia real de objetos relacionados, Abstract Factory puede ser excesivo. En esos casos, una instancia directa, una función simple o un [Factory Method](/blog/patron-factory-method/) suelen ser suficientes.

## Ventajas y desventajas

### Ventajas

- **Consistencia:** evita mezclar productos de familias incompatibles.
- **Desacoplamiento:** el cliente depende de interfaces, no de implementaciones concretas.
- **Escalabilidad por familias:** permite agregar una nueva familia creando una nueva fábrica concreta.
- **Organización:** centraliza la creación de productos relacionados.

### Desventajas

- **Más abstracciones:** incrementa la cantidad de interfaces y clases.
- **Costo de cambio:** agregar un nuevo tipo de producto a la familia obliga a modificar la fábrica abstracta y todas sus implementaciones.
- **Sobrecosto:** puede ser demasiado para sistemas simples con poca variación.

## Lo que debes recordar

- Abstract Factory pertenece a los **patrones creacionales**.
- Crea **familias** de objetos relacionados o compatibles.
- El cliente trabaja contra **contratos**, no contra clases concretas.
- Ayuda a evitar combinaciones inválidas entre productos de distintas variantes.
- Se diferencia de [Factory Method](/blog/patron-factory-method/) porque cubre varios productos, no solo uno.
- No conviene usarlo cuando no existe una familia real de productos.

## Referencias

- [Refactoring Guru - Abstract Factory](https://refactoring.guru/design-patterns/abstract-factory)
- [Devtalles - Patrones de Diseño: Soluciones prácticas y eficientes](https://cursos.devtalles.com/courses/patrones-diseno)
