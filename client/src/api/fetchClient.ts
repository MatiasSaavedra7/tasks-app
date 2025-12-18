const BASE_URL: string = import.meta.env.VITE_API_BASE_URL as string;

// Interfaz robusta
interface FetchOptions extends Omit<RequestInit, 'body'> {
  body?: Record<string, unknown> | unknown[] | null;
}

// Permitir tipado dinamico
export const fetchClient = async <T>(
  endpoint: string,
  options: FetchOptions = {}
): Promise<T> => {
  const { body, ...customConfig } = options;

  const headers: HeadersInit = {
    "Content-Type": "application/json",
    ...customConfig.headers,
  };

  const config: RequestInit = {
    ...customConfig,
    headers,
    // credentials: Esto permite enviar y recibir cookies (Incluyendo el JWT)
    credentials: "include",
  };

  if (body) {
    config.body = JSON.stringify(body);
  }

  const response = await fetch(`${BASE_URL}${endpoint}`, config);

  // Manejo de errores
  if (!response.ok) {
    let errorMessage = "Error desconocido";
    try {
      const errorData = await response.json();
      errorMessage = errorData.message || errorMessage;
    } catch {
      errorMessage = await response.text();
    }

    throw new Error(errorMessage);
  }

  // Manejar el Error 204 (Contenido vacio)
  if (response.status === 204) {
    return null as T;
  }

  // Verificar si la respuesta es JSON antes de parsear
  const contentType = response.headers.get("content-type");
  if (contentType && contentType.includes("application/json")) {
    return response.json();
  }

  // Si no es JSON (ej: texto plano "OK"), devolver como texto
  return response.text() as unknown as T;
};
