export abstract class ValueObject<T extends object> {
  protected props: T | undefined;

  protected constructor(props: T) {
    this.props = Object.freeze(props);
  }

  equals(valueObject?: ValueObject<T>): boolean {
    if (!valueObject) {
      return false;
    }
    return JSON.stringify(this.props) === JSON.stringify(valueObject.props);
  }
}
