export abstract class DomainEvent {
  abstract readonly eventName: string;
  readonly occuredAt: Date = new Date();
}
