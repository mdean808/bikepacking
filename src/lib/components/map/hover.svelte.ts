class HoverState {
  #marker: number | null = $state(null);
  #image = $state(false);
  #profileDay: () => number | null;

  constructor(profileDay: () => number | null) {
    this.#profileDay = profileDay;
  }

  get dayIndex(): number | null {
    return this.#image ? null : (this.#marker ?? this.#profileDay());
  }

  get cursor(): string {
    return this.#image || this.#marker !== null ? 'pointer' : '';
  }

  isDimmed(i: number): boolean {
    return this.dayIndex !== null && this.dayIndex !== i;
  }

  enterMarker(i: number) {
    this.#marker = i;
  }
  leaveMarker() {
    this.#marker = null;
  }
  enterImage() {
    this.#image = true;
  }
  leaveImage() {
    this.#image = false;
  }
}

export const createHoverState = (profileDay: () => number | null) => new HoverState(profileDay);
