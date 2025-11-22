export class NotFoundError extends Error {
  constructor(message?: string) {
    super(message ?? ' Resource not found')
  }
}

export class ForbiddenError extends Error {
  constructor(message?: string) {
    super(message ?? 'Forbidden resource')
  }
}
