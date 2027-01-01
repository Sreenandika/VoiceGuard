export function emailError(input: HTMLInputElement): string | undefined {
  if (!input.value.trim()) return 'Enter your email address.'
  if (input.validity.typeMismatch) return 'Enter a valid email address.'
}

export function focusInvalidField(form: HTMLFormElement, name: string) {
  const field = form.elements.namedItem(name)
  if (field instanceof HTMLInputElement) requestAnimationFrame(() => field.focus())
}
