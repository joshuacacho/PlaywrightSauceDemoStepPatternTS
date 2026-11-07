// In TypeScript, `catch (error)` is `unknown`, so `error.message` isn't allowed directly.
// This keeps the existing "message + cause" pattern working.
export function toMessage(error: unknown): string {
  return error instanceof Error ? error.message : String(error);
}
