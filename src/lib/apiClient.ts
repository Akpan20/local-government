// src/lib/apiClient.ts
const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL;

if (!API_BASE_URL) {
  console.error(
    "CRITICAL ERROR: NEXT_PUBLIC_API_BASE_URL is not defined at the module level. API calls will fail. " +
    "Please ensure it is set in your environment (e.g., .env.local or package.json script). " +
    "Example: NEXT_PUBLIC_API_BASE_URL=http://localhost:3001/api"
  );
} else if (
    typeof window !== 'undefined' && 
    window.location.protocol === 'https:' && 
    API_BASE_URL.startsWith('http://')
) {
  console.warn(
    "WARNING: Your site is served over HTTPS (" + window.location.href + "), but NEXT_PUBLIC_API_BASE_URL is an HTTP URL (" + API_BASE_URL + "). " +
    "This will likely cause 'TypeError: Failed to fetch' errors due to mixed content blocking by the browser. " +
    "Ensure NEXT_PUBLIC_API_BASE_URL points to an HTTPS address for your backend API when your frontend is served over HTTPS."
  );
}


export interface ApiErrorResponse {
  message: string;
  errors?: {
    _errors: string[];
    [key: string]: any; 
  } | { _errors: string[] };
}

interface RequestOptions extends RequestInit {
  token?: string | null; 
  isFormData?: boolean;
}

async function apiClient<T>(
  endpoint: string,
  options: RequestOptions = {}
): Promise<T> {
  if (!API_BASE_URL) {
    // This check is crucial and should prevent fetch if URL is missing.
    const errorMessage = "API_BASE_URL is not configured. Cannot make API calls.";
    console.error(`apiClient Error: ${errorMessage} Endpoint: ${endpoint}`);
    throw new Error(errorMessage);
  }

  const { token, isFormData, ...fetchOptions } = options; 
  const requestHeaders = new Headers(fetchOptions.headers);

  if (!isFormData && !(fetchOptions.body instanceof FormData)) {
    if (!requestHeaders.has('Content-Type')) {
        requestHeaders.set('Content-Type', 'application/json');
    }
  }

  if (token) {
    requestHeaders.set('Authorization', `Bearer ${token}`);
  }

  const fullUrl = `${API_BASE_URL}${endpoint}`;
  // Using a simple log for fetchOptions to avoid issues with JSON.stringify on complex objects like FormData
  console.log(`apiClient: Attempting to fetch from URL: ${fullUrl}, Method: ${fetchOptions.method || 'GET'}`); 

  let response: Response;
  try {
    response = await fetch(fullUrl, {
      ...fetchOptions,
      headers: requestHeaders,
    });
  } catch (error: any) {
    // Network errors (server down, DNS issues, some CORS) will throw here
    console.error(`apiClient Fetch Error: Request to ${fullUrl} failed. Raw error object:`, error);
    
    let detailedMessage = `Failed to fetch from API endpoint: ${fullUrl}.`;

    if (error instanceof TypeError && error.message.toLowerCase().includes('failed to fetch')) {
      detailedMessage += ` This is often due to:
      1. The backend server at ${API_BASE_URL} is not running or is inaccessible. Please ensure 'npm run dev:server' (or equivalent) is running and healthy. Check its console output for errors.
      2. A network issue (e.g., DNS, firewall, proxy) preventing connection to the server.
      3. CORS policy on the server blocking the request. Verify server logs and CORS configuration in 'server/index.ts'. Ensure 'CLIENT_URL' (currently '${process.env.CLIENT_URL || 'http://localhost:9002'}') matches your frontend URL.
      4. Mixed Content: If your Next.js app is on HTTPS and the API_BASE_URL is HTTP, browsers will block the request.
      Original error: ${error.message}`;
    } else {
      detailedMessage += ` An unexpected error occurred: ${error.message}`;
    }
    detailedMessage += "\nCheck your browser's developer console (Network tab and Console tab) for more specific error messages from the browser itself (e.g., CORS errors, connection refused, ERR_CONNECTION_REFUSED).";
    throw new Error(detailedMessage);
  }


  if (!response.ok) {
    let errorMessage: string;
    const errorContentType = response.headers.get("content-type");

    if (errorContentType && errorContentType.includes("application/json")) {
      try {
        const errorData: ApiErrorResponse = await response.json();
        errorMessage = errorData.message; 
        if (errorData.errors) {
          const fieldKeys = Object.keys(errorData.errors).filter(k => k !== '_errors');
          if (fieldKeys.length > 0) {
            const firstFieldKey = fieldKeys[0];
            // Type assertion to help TypeScript understand the structure
            const fieldErrorObj = errorData.errors[firstFieldKey as keyof typeof errorData.errors] as { _errors?: string[] } | undefined;
            if (fieldErrorObj && fieldErrorObj._errors && Array.isArray(fieldErrorObj._errors) && fieldErrorObj._errors.length > 0) {
              errorMessage = fieldErrorObj._errors[0];
            }
          } else if (Array.isArray((errorData.errors as { _errors?: string[] })._errors) && (errorData.errors as { _errors: string[] })._errors.length > 0) {
             errorMessage = (errorData.errors as { _errors: string[] })._errors[0];
          }
        }
      } catch (e) {
        errorMessage = response.statusText || `Request failed with status ${response.status} and could not parse JSON error response.`;
      }
    } else {
      try {
        const errorText = await response.text();
        errorMessage = errorText || response.statusText || `Request failed with status ${response.status}.`;
      } catch (e) {
        errorMessage = `Request failed with status ${response.status} and failed to read error text.`;
      }
    }
    console.error(`apiClient HTTP Error: ${response.status} ${response.statusText} from ${fullUrl}. Message: ${errorMessage}`);
    throw new Error(errorMessage);
  }

  if (response.status === 204) { 
    return undefined as T;
  }
  
  const contentType = response.headers.get("content-type");
  if (contentType && contentType.indexOf("application/json") !== -1) {
    const text = await response.text();
    if (!text) { 
        return undefined as T;
    }
    try {
        return JSON.parse(text) as T;
    } catch (e) {
        console.error(`apiClient Error: Failed to parse JSON response from ${fullUrl}. Text: "${text.substring(0,100)}..."`, e);
        throw new Error(`Received malformed JSON response from server: ${fullUrl}`);
    }
  } else {
    // For non-JSON responses, just return the text
    return response.text() as unknown as T; 
  }
}

export default apiClient;
