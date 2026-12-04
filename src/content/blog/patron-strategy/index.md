---
title: "Patrón Strategy"
description: "Aprende a intercambiar algoritmos en tiempo de ejecución utilizando el patrón Strategy."
date: 2026-12-04
tags: ["patron-de-diseno", "patron-de-comportamiento"]
draft: false
---

## Introducción

**Strategy** es un patrón de diseño de comportamiento que permite definir una familia de algoritmos, encapsular cada uno en una clase separada y hacerlos intercambiables.

Su propósito es que el código que usa un algoritmo no dependa de su implementación concreta. Así, puedes cambiar el comportamiento en tiempo de ejecución sin modificar el contexto que lo utiliza.

## ¿Qué problema resuelve?

Imaginemos un checkout de una tienda online. El usuario puede pagar con tarjeta, PayPal o transferencia bancaria. Una primera implementación podría resolverlo con condicionales:

```typescript title="checkout.service.ts"
class CheckoutService {
  async pay(method: string, amount: number): Promise<void> {
    if (method === "card") {
      console.log(`Validando tarjeta...`);
      console.log(`Cobrado $${amount} con tarjeta`);
    } else if (method === "paypal") {
      console.log(`Redirigiendo a PayPal...`);
      console.log(`Cobrado $${amount} con PayPal`);
    } else if (method === "bank_transfer") {
      console.log(`Generando referencia bancaria...`);
      console.log(`Cobrado $${amount} por transferencia`);
    } else {
      throw new Error("Método de pago no soportado");
    }
  }
}
```

Aunque funciona, esta clase concentra todos los algoritmos de pago. Cada vez que aparece un nuevo método (por ejemplo, criptomonedas o pago en cuotas), hay que modificar `CheckoutService`.

**¿Qué ocurre cuando los comportamientos posibles siguen creciendo y cada uno tiene reglas distintas?**

El código se llena de condicionales, se vuelve difícil de probar y cualquier cambio puede afectar métodos de pago que ya funcionaban.

## ¿Cómo funciona Strategy?

Strategy propone extraer cada algoritmo a su propia clase y definir un **contrato** común para todos.

El objeto que necesita ejecutar la acción (el **contexto**) no conoce los detalles de cada algoritmo: solo depende de la interfaz. La estrategia concreta se puede definir al crear el contexto o cambiar en tiempo de ejecución.

### Flujo de ejecución

1. **Definir:** crear una interfaz con la operación que comparten los algoritmos.
2. **Implementar:** crear una estrategia concreta por cada variante del comportamiento.
3. **Componer:** pasar una estrategia al contexto.
4. **Delegar:** el contexto ejecuta la estrategia sin conocer su implementación.

```mermaid
flowchart TD
    A["Cliente / Checkout"] --> B["PaymentProcessor (contexto)"]
    B --> C["PaymentStrategy (contrato)"]
    C --> D["CreditCardPayment"]
    C --> E["PayPalPayment"]
    C --> F["BankTransferPayment"]
    D --> G["Resultado del pago"]
    E --> G
    F --> G
```

## Ejemplo práctico

Vamos a implementar el checkout usando estrategias de pago.

El objetivo es poder agregar o cambiar métodos de pago sin modificar la lógica del procesador.

### 1. Definir el contrato

Primero definimos la interfaz común que todas las estrategias deben cumplir.

```typescript title="payment-strategy.ts"
export interface PaymentStrategy {
  pay(amount: number): Promise<void>;
}
```

Este contrato representa la acción que el negocio necesita: cobrar un monto. No dice nada sobre tarjetas, APIs externas o referencias bancarias.

### 2. Implementar estrategias concretas

Cada método de pago encapsula su propio algoritmo.

```typescript title="credit-card-payment.ts"
import { PaymentStrategy } from "./payment-strategy";

export class CreditCardPayment implements PaymentStrategy {
  constructor(
    private cardHolder: string,
    private cardNumber: string,
  ) {}

  async pay(amount: number): Promise<void> {
    const lastFourDigits = this.cardNumber.slice(-4);

    console.log(`Validando tarjeta de ${this.cardHolder}...`);
    console.log(
      `Cobrado $${amount} con tarjeta terminada en ${lastFourDigits}`,
    );
  }
}
```

```typescript title="paypal-payment.ts"
import { PaymentStrategy } from "./payment-strategy";

export class PayPalPayment implements PaymentStrategy {
  constructor(private email: string) {}

  async pay(amount: number): Promise<void> {
    console.log(`Redirigiendo a PayPal para ${this.email}...`);
    console.log(`Cobrado $${amount} con PayPal`);
  }
}
```

```typescript title="bank-transfer-payment.ts"
import { PaymentStrategy } from "./payment-strategy";

export class BankTransferPayment implements PaymentStrategy {
  constructor(private accountNumber: string) {}

  async pay(amount: number): Promise<void> {
    console.log(`Generando referencia para la cuenta ${this.accountNumber}...`);
    console.log(`Pago de $${amount} pendiente por transferencia bancaria`);
  }
}
```

Si mañana se agrega un nuevo método, como criptomonedas, basta con crear otra clase que implemente `PaymentStrategy`.

### 3. Crear el contexto

El contexto recibe una estrategia y delega en ella la ejecución del pago.

```typescript title="payment-processor.ts"
import { PaymentStrategy } from "./payment-strategy";

export class PaymentProcessor {
  constructor(private strategy: PaymentStrategy) {}

  setStrategy(strategy: PaymentStrategy): void {
    this.strategy = strategy;
  }

  async checkout(amount: number): Promise<void> {
    if (amount <= 0) {
      throw new Error("El monto debe ser mayor a cero");
    }

    await this.strategy.pay(amount);
  }
}
```

`PaymentProcessor` no sabe cómo se cobra; solo valida reglas propias del checkout y delega el pago a la estrategia configurada.

### 4. Utilizar las estrategias

Finalmente, el cliente elige la estrategia según la opción seleccionada por el usuario.

```typescript title="main.ts"
import { PaymentProcessor } from "./payment-processor";
import { CreditCardPayment } from "./credit-card-payment";
import { PayPalPayment } from "./paypal-payment";
import { BankTransferPayment } from "./bank-transfer-payment";

async function main() {
  const amount = 120;
  const selectedMethod = "paypal";

  const strategies = {
    card: new CreditCardPayment("Gaspar", "4111111111111234"),
    paypal: new PayPalPayment("gaspar@example.com"),
    bank_transfer: new BankTransferPayment("ES76-0000-0000-0000"),
  };

  const processor = new PaymentProcessor(strategies.card);
  processor.setStrategy(strategies[selectedMethod]);

  await processor.checkout(amount);
}

main();
```

La decisión de qué estrategia usar queda en el borde de la aplicación, mientras que el contexto permanece estable. Este mismo enfoque aplica a otros casos reales como cálculo de envíos, descuentos, compresión de archivos o autenticación.

## ¿Cuándo utilizarlo?

Strategy resulta especialmente útil cuando:

- Tienes varias formas de realizar una misma operación.
- Quieres cambiar el comportamiento en tiempo de ejecución.
- Quieres eliminar condicionales grandes que seleccionan algoritmos.
- Necesitas aislar reglas específicas para probarlas o extenderlas con facilidad.

**¿Cuándo no utilizarlo?**

Si solo hay una o dos variantes simples y no van a crecer, una función o un condicional pequeño puede ser suficiente. Introducir estrategias en esos casos agrega clases e interfaces innecesarias.

## Ventajas y desventajas

### Ventajas

- **Extensibilidad:** permite agregar nuevos algoritmos sin modificar el contexto.
- **Separación de responsabilidades:** cada estrategia encapsula su propio comportamiento.
- **Intercambiabilidad:** el algoritmo se puede cambiar en tiempo de ejecución.
- **Testabilidad:** facilita probar cada estrategia de forma aislada.

### Desventajas

- **Más clases:** aumenta la cantidad de archivos y componentes.
- **Configuración adicional:** el cliente debe conocer qué estrategia seleccionar.
- **Sobrecosto:** puede ser excesivo para comportamientos muy simples.

## Lo que debes recordar

- Strategy pertenece a los **patrones de comportamiento**.
- Encapsula algoritmos que resuelven una misma tarea de formas diferentes.
- El contexto delega el trabajo a una estrategia a través de un contrato común.
- Permite reemplazar `if/else` o `switch` grandes cuando las variantes crecen.
- La estrategia puede seleccionarse en tiempo de ejecución.
- No conviene usarlo cuando las variantes son pocas y estables.

## Referencias

- [Refactoring Guru - Strategy](https://refactoring.guru/design-patterns/strategy)
- [Devtalles - Patrones de Diseño: Soluciones prácticas y eficientes](https://cursos.devtalles.com/courses/patrones-diseno)
