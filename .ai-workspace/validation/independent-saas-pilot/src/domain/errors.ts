export interface ValidationIssue {
  field: string;
  message: string;
}

export interface PublicErrorBody {
  error: {
    code: string;
    message: string;
    details?: ValidationIssue[];
    requestId: string;
  };
}

/**
 * Typed domain/application error base so internal exceptions never leak to HTTP clients.
 */
export class AppError extends Error {
  public readonly statusCode: number;
  public readonly code: string;
  public readonly details?: ValidationIssue[];

  constructor(
    statusCode: number,
    code: string,
    message: string,
    details?: ValidationIssue[],
  ) {
    super(message);
    this.name = new.target.name;
    this.statusCode = statusCode;
    this.code = code;
    if (details !== undefined) {
      this.details = details;
    }
  }
}

export class BadRequestError extends AppError {
  constructor(message: string, code = "BAD_REQUEST") {
    super(400, code, message);
  }
}

export class AuthenticationError extends AppError {
  constructor(message = "Autenticação obrigatória ou token inválido.") {
    super(401, "UNAUTHENTICATED", message);
  }
}

export class AuthorizationError extends AppError {
  constructor(message = "Acesso negado para esta operação ou organização.") {
    super(403, "FORBIDDEN", message);
  }
}

export class NotFoundError extends AppError {
  constructor(message = "Recurso não encontrado.") {
    super(404, "NOT_FOUND", message);
  }
}

export class ConflictError extends AppError {
  constructor(message = "Conflito de estado ou unicidade.") {
    super(409, "CONFLICT", message);
  }
}

export class PayloadTooLargeError extends AppError {
  constructor(message = "Payload excede o limite permitido.") {
    super(413, "PAYLOAD_TOO_LARGE", message);
  }
}

export class ValidationError extends AppError {
  constructor(details: ValidationIssue[], message = "Dados de entrada inválidos.") {
    super(422, "VALIDATION_ERROR", message, details);
  }
}

/**
 * Converts any thrown value into a safe public HTTP status and error envelope.
 * Never exposes stack traces, file paths, or SQL driver internals.
 */
export function toPublicErrorResponse(
  error: unknown,
  requestId: string,
): { statusCode: number; body: PublicErrorBody } {
  if (error instanceof AppError) {
    const payload: PublicErrorBody["error"] = {
      code: error.code,
      message: error.message,
      requestId,
    };
    if (error.details !== undefined) {
      payload.details = error.details;
    }
    return {
      statusCode: error.statusCode,
      body: { error: payload },
    };
  }

  return {
    statusCode: 500,
    body: {
      error: {
        code: "INTERNAL_ERROR",
        message: "Erro interno do servidor.",
        requestId,
      },
    },
  };
}
