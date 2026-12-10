---
title: "Patrón Factory Method"
description: "Aprende a delegar la creación de objetos a subclases utilizando el patrón Factory Method."
date: 2026-12-09
tags: ["patron-de-diseno", "patron-creacional"]
draft: false
---

## Introducción

**Factory Method** es un patrón de diseño creacional que define una interfaz para crear objetos, pero permite que las subclases decidan qué clase concreta instanciar.

Su propósito es separar la lógica que **usa** un objeto de la lógica que lo **crea**. En lugar de instanciar productos concretos directamente con `new`, el código delega la creación a un método de fábrica que puede ser redefinido por las subclases.

## ¿Qué problema resuelve?

Imaginemos un sistema que envía notificaciones. Al principio solo soporta correo electrónico, pero con el tiempo también debe enviar SMS y notificaciones push.

Una primera implementación podría resolverlo con condicionales dentro de una misma clase:

```typescript title="notification-service.ts"
class NotificationService {
  async notify(channel: string, to: string, message: string): Promise<void> {
    if (channel === "email") {
      console.log(`Enviando email a ${to}`);
      console.log(`Mensaje: ${message}`);
    } else if (channel === "sms") {
      console.log(`Enviando SMS a ${to}: ${message}`);
    } else if (channel === "push") {
      console.log(`Enviando push a ${to}: ${message}`);
    } else {
      throw new Error("Canal no soportado");
    }

    console.log("Notificación procesada.");
  }
}
```

Aunque funciona, esta clase mezcla dos responsabilidades: decidir **qué** notificador crear y definir **cómo** se procesa una notificación.

Cada vez que aparece un nuevo canal (por ejemplo, WhatsApp o Slack), hay que modificar `NotificationService`.

**¿Qué ocurre cuando la creación de objetos varía y, además, la clase que los usa también contiene lógica de negocio importante?**

El código se llena de condicionales, se vuelve difícil de extender y cualquier cambio en un canal puede afectar a los demás.

## ¿Cómo funciona Factory Method?

Factory Method propone mover la creación del objeto a un método especializado: el **factory method**.

La clase que contiene la lógica de negocio (el **Creator**) declara ese método y lo utiliza para obtener el producto que necesita. Las subclases (los **Concrete Creators**) redefinen el método para decidir qué producto concreto crear.

De esta forma, el creator trabaja contra un **contrato** común (`Product`) y no depende de clases concretas.

### Flujo de creación

1. **Definir:** crear una interfaz común para los productos.
2. **Implementar:** crear un producto concreto por cada variante.
3. **Declarar:** definir un creator con un factory method que retorne el contrato.
4. **Delegar:** las subclases implementan el factory method y el creator usa el producto sin conocer su tipo concreto.

```mermaid
flowchart TD
    A["Cliente"] --> B["NotificationChannel (creator)"]
    B --> C["createNotifier() (factory method)"]
    B --> D["notify() usa el Notifier"]
    C --> E["EmailChannel"]
    C --> F["SmsChannel"]
    C --> G["PushChannel"]
    E --> H["EmailNotifier"]
    F --> I["SmsNotifier"]
    G --> J["PushNotifier"]
    H --> K["Notifier (contrato)"]
    I --> K
    J --> K
```

## Ejemplo práctico

Vamos a implementar el sistema de notificaciones utilizando Factory Method.

El objetivo es poder agregar nuevos canales sin modificar la lógica común que procesa las notificaciones.

### 1. Definir el contrato del producto

Primero definimos la interfaz que todos los notificadores deben cumplir.

```typescript title="notifier.ts"
export interface Notifier {
  send(to: string, message: string): Promise<void>;
}
```

Este contrato representa la acción que el sistema necesita: enviar un mensaje a un destinatario. No dice nada sobre correos, APIs de SMS o servicios push.

### 2. Implementar productos concretos

Cada canal encapsula su propia forma de enviar una notificación.

```typescript title="email-notifier.ts"
import { Notifier } from "./notifier";

export class EmailNotifier implements Notifier {
  async send(to: string, message: string): Promise<void> {
    console.log(`Enviando email a ${to}`);
    console.log(`Asunto: Notificación | Cuerpo: ${message}`);
  }
}
```

```typescript title="sms-notifier.ts"
import { Notifier } from "./notifier";

export class SmsNotifier implements Notifier {
  async send(to: string, message: string): Promise<void> {
    console.log(`Enviando SMS a ${to}: ${message}`);
  }
}
```

```typescript title="push-notifier.ts"
import { Notifier } from "./notifier";

export class PushNotifier implements Notifier {
  async send(to: string, message: string): Promise<void> {
    console.log(`Enviando push al dispositivo de ${to}: ${message}`);
  }
}
```

Si mañana se agrega un nuevo canal, como WhatsApp, basta con crear otra clase que implemente `Notifier`.

### 3. Crear el Creator

El creator declara el factory method y contiene la lógica de negocio que depende del producto.

```typescript title="notification-channel.ts"
import { Notifier } from "./notifier";

export abstract class NotificationChannel {
  // Factory Method: las subclases deciden qué notificador crear
  protected abstract createNotifier(): Notifier;

  async notify(to: string, message: string): Promise<void> {
    const notifier = this.createNotifier();

    console.log("Registrando notificación...");
    await notifier.send(to, message);
    console.log("Notificación procesada.");
  }
}
```

`NotificationChannel` no sabe si el mensaje se enviará por email, SMS o push. Solo sabe que necesita un `Notifier` y que debe ejecutar el flujo común de notificación.

### 4. Implementar los Concrete Creators

Cada subclase redefine el factory method para crear el producto adecuado.

```typescript title="email-channel.ts"
import { NotificationChannel } from "./notification-channel";
import { Notifier } from "./notifier";
import { EmailNotifier } from "./email-notifier";

export class EmailChannel extends NotificationChannel {
  protected createNotifier(): Notifier {
    return new EmailNotifier();
  }
}
```

```typescript title="sms-channel.ts"
import { NotificationChannel } from "./notification-channel";
import { Notifier } from "./notifier";
import { SmsNotifier } from "./sms-notifier";

export class SmsChannel extends NotificationChannel {
  protected createNotifier(): Notifier {
    return new SmsNotifier();
  }
}
```

```typescript title="push-channel.ts"
import { NotificationChannel } from "./notification-channel";
import { Notifier } from "./notifier";
import { PushNotifier } from "./push-notifier";

export class PushChannel extends NotificationChannel {
  protected createNotifier(): Notifier {
    return new PushNotifier();
  }
}
```

Cada creator concreto conoce únicamente el producto que le corresponde crear.

### 5. Utilizar el Factory Method

Finalmente, el cliente elige el canal según la opción seleccionada por la aplicación.

```typescript title="main.ts"
import { NotificationChannel } from "./notification-channel";
import { EmailChannel } from "./email-channel";
import { SmsChannel } from "./sms-channel";
import { PushChannel } from "./push-channel";

function getChannel(type: "email" | "sms" | "push"): NotificationChannel {
  const channels: Record<string, NotificationChannel> = {
    email: new EmailChannel(),
    sms: new SmsChannel(),
    push: new PushChannel(),
  };

  return channels[type];
}

async function main() {
  const channel = getChannel("sms");

  await channel.notify("+5491112345678", "Tu pedido fue enviado.");
}

main();
```

La decisión de qué canal usar queda en el borde de la aplicación, mientras que la lógica común de `notify()` permanece estable. Este mismo enfoque aplica a otros casos reales como exportadores de reportes (PDF, CSV), conectores de almacenamiento o parsers de archivos.

## ¿Cuándo utilizarlo?

Factory Method resulta especialmente útil cuando:

- Una clase necesita crear objetos, pero no debe depender de sus clases concretas.
- Quieres centralizar una lógica común y delegar solo la creación del producto.
- Existen varias variantes de un mismo producto que pueden crecer con el tiempo.
- Quieres extender el sistema agregando nuevas clases en lugar de modificar condicionales existentes.

**¿Cuándo no utilizarlo?**

Si solo existe un producto, no hay variantes reales y la creación es simple, una instancia directa con `new` o una función pequeña puede ser suficiente. Introducir Factory Method en esos casos agrega herencia y clases innecesarias.

## Ventajas y desventajas

### Ventajas

- **Desacoplamiento:** el creator depende del contrato del producto, no de implementaciones concretas.
- **Extensibilidad:** permite agregar nuevos productos creando nuevas subclases.
- **Responsabilidad clara:** separa la lógica de negocio de la lógica de creación.
- **Reutilización:** la lógica común del creator se comparte entre todos los canales.

### Desventajas

- **Más clases:** aumenta la cantidad de archivos y jerarquías.
- **Complejidad adicional:** puede ser excesivo para casos simples.
- **Herencia:** la solución clásica depende de subclases; en algunos casos una composición o una fábrica simple puede ser más directa.

## Lo que debes recordar

- Factory Method pertenece a los **patrones creacionales**.
- Encapsula la creación de objetos detrás de un método que las subclases pueden redefinir.
- El creator trabaja con un **contrato** (`Product`), no con clases concretas.
- Permite agregar nuevas variantes sin modificar la lógica común del creator.
- No es lo mismo que una "simple factory": aquí la creación se delega mediante polimorfismo.
- Es útil cuando la creación varía y convive con lógica de negocio compartida.
- No conviene usarlo cuando no existe una variación real en los productos.

## Referencias

- [Refactoring Guru - Factory Method](https://refactoring.guru/design-patterns/factory-method)
- [Devtalles - Patrones de Diseño: Soluciones prácticas y eficientes](https://cursos.devtalles.com/courses/patrones-diseno)
