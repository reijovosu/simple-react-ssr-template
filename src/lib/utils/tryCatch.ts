export const tryCatch = async <T>(
  promise: Promise<T>,
): Promise<{ error: null; result: T } | { error: Error; result: null }> => {
  try {
    return { error: null, result: await promise };
  } catch (error) {
    return {
      error: error instanceof Error ? error : new Error(String(error)),
      result: null,
    };
  }
};
