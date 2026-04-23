export function logInfo(message: string, data?: unknown) {
  console.log(`[INFO] ${message}`);
  if (data !== undefined) {
    console.log(JSON.stringify(data, null, 2));
  }
}

export function logError(message: string, error?: unknown) {
  console.error(`[ERROR] ${message}`);
  if (error !== undefined) {
    console.error(error);
  }
}
