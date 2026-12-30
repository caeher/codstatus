export type Lang = 'en' | 'es'

export const SUPPORTED_LANGS: Lang[] = ['en', 'es']

export const translations = {
  en: {
    meta: {
      title: 'HTTP Status Codes — Interactive Reference',
      description:
        'Learn HTTP status codes with animated request/response diagrams, real-world scenarios, and code examples.',
    },
    brand: {
      namePrefix: 'HTTP',
      nameAccent: 'Codes',
    },
    language: {
      groupLabel: 'Language',
      en: 'English',
      es: 'Spanish',
    },
    theme: {
      toLight: 'Switch to light theme',
      toDark: 'Switch to dark theme',
    },
    notFound: {
      title: 'Page not found',
      description:
        'The HTTP status code you are looking for does not exist in this reference.',
      backHome: 'Back to all codes',
    },
    favorites: {
      title: 'Favorites',
      subtitle: 'Your saved HTTP status codes',
      filterLabel: 'Favorites',
      empty: 'No favorite codes yet. Click the star icon on any card to add it to your list.',
      add: 'Add to favorites',
      remove: 'Remove from favorites',
    },
    nav: {
      codes: (n: number) => `${n} codes`,
      families: '5 families',
    },
    hero: {
      badge: 'Interactive HTTP Reference — RFC 7231',
      title1: 'HTTP Status Codes',
      title2: 'Explained Visually',
      subtitle:
        'Animated request/response diagrams, real-world scenarios, and copy-ready code examples for every HTTP status code you will ever encounter.',
    },
    filter: {
      all: 'All codes',
      advanced: 'Advanced filters',
      method: 'Method',
      anyMethod: 'Any method',
      clear: 'Clear filters',
      results: (n: number) => `${n} matching code${n !== 1 ? 's' : ''}`,
      empty: 'No status codes match these filters',
    },
    search: {
      placeholder: 'Search by code, name, or keyword...',
      results: (n: number, q: string) =>
        `${n} result${n !== 1 ? 's' : ''} for \u201c${q}\u201d`,
      empty: 'No status codes match your search',
      clear: 'Clear search',
    },
    grid: {
      codes: (n: number) => `${n} codes`,
    },
    exportData: {
      label: 'Export data',
      download: (format: string) => `Download all status codes as ${format}`,
    },
    footer: {
      label: 'HTTP Codes — Interactive Reference',
      rfc: 'Based on RFC 7231, RFC 7232, RFC 7233, RFC 7235',
    },
    properties: {
      methods: 'Common methods',
      cacheable: 'Cacheable',
      notCacheable: 'Not cacheable',
      cacheableHint: 'Caches may store it by default, without explicit freshness headers (RFC 9110)',
      notCacheableHint: 'Not stored by default; may require explicit Cache-Control or Expires headers',
      idempotent: 'Idempotent',
      notIdempotent: 'Not always idempotent',
      idempotentHint: 'Every method that commonly returns it is idempotent, so the request is safe to retry',
      notIdempotentHint: 'Some methods that commonly return it are not idempotent (e.g. POST, PATCH)',
    },
    detail: {
      allCodes: 'All Codes',
      previous: 'Previous',
      next: 'Next',
      useCase: 'Use case:',
      tabs: {
        overview: 'Overview',
        request: 'HTTP Examples',
        tips: 'Tips & Use Cases',
        demo: 'Live Demo',
      },
      overview: {
        whatIs: (code: number, name: string) => `What is ${code} ${name}?`,
        scenario: 'Real-world Scenario',
        quickLook: 'Quick Look — HTTP Exchange',
      },
      request: {
        httpRequest: 'HTTP Request',
        httpResponse: (code: number, name: string) =>
          `HTTP Response — ${code} ${name}`,
        handleJS: 'Handle in JavaScript / TypeScript',
        curl: 'cURL Command',
      },
      tips: {
        bestPractices: 'Best Practices & Tips',
        commonUseCases: 'Common Use Cases',
        relatedCodes: 'Related Status Codes',
      },
      demo: {
        requestTimeline: 'Request Timeline',
      },
      timeline: {
        clientPrepares: (method: string, path: string) =>
          `The client builds a ${method} request to ${path}`,
        clientPreparesLabel: 'Client prepares request',
        sentOverNetwork: 'Request sent over TCP/IP',
        sentOverNetworkDetail:
          'The HTTP request is serialized and sent through the network to the server.',
        serverReceives: 'Server receives & routes',
        serverReceivesDetail:
          'The server parses the request, matches it to a handler, and begins processing.',
        handlerSuccess: 'Handler executes successfully',
        handlerSuccessDetail:
          'Business logic runs without error. Data is retrieved or created.',
        redirectDecision: 'Redirect decision made',
        redirectDecisionDetail:
          'The server determines the resource is at a different location.',
        requestFails: 'Request validation fails',
        requestFailsDetail:
          'The server inspects the request and finds an issue originating from the client.',
        serverError: 'Server-side error occurs',
        serverErrorDetail:
          'An unexpected condition prevents the server from fulfilling the request.',
        responseLabel: (code: number, name: string) =>
          `Response: ${code} ${name}`,
        responseDetail:
          'The server serializes and sends the HTTP response back to the client.',
        clientHandles: 'Client handles response',
        clientHandlesSuccess:
          'The client parses the response body and updates the UI.',
        clientHandlesRedirect:
          'The client follows the Location header and makes a new request.',
        clientHandlesError:
          'The client parses the error and shows an appropriate message to the user.',
      },
      typeLabels: {
        success: 'Success',
        redirect: 'Redirection',
        info: 'Informational',
        'client-error': 'Client Error',
        'server-error': 'Server Error',
      },
      codeExamples: {
        fetchFileName: 'fetchData.ts',
        typescript: 'TYPESCRIPT',
        bash: 'BASH',
        terminal: 'terminal',
        bodyPlaceholder: '// request body here',
        redirectComment:
          '// Browser follows redirect automatically\n    // For manual redirect handling:',
        retryComment: '// Consider retrying with exponential backoff',
      },
    },
    requestFlow: {
      title: 'Request / Response Flow',
      replay: 'Replay',
      client: 'CLIENT',
      server: 'SERVER',
      waiting: 'Waiting to send request...',
      sending: 'Sending request to server...',
      processing: 'Server processing',
      responding: 'Server sending response...',
      error: (name: string) => `Error: ${name}`,
      redirect: (location: string) => `Redirect → ${location}`,
      informational: (name: string) => `Informational: ${name}`,
      success: (name: string) => `Success: ${name}`,
    },
    codeBlock: {
      request: 'REQUEST',
      response: 'RESPONSE',
      copyCode: 'Copy code',
    },
  },
  es: {
    meta: {
      title: 'Códigos de Estado HTTP — Referencia Interactiva',
      description:
        'Aprende los códigos de estado HTTP con diagramas animados de petición/respuesta, escenarios del mundo real y ejemplos de código.',
    },
    brand: {
      namePrefix: 'HTTP',
      nameAccent: 'Códigos',
    },
    language: {
      groupLabel: 'Idioma',
      en: 'Inglés',
      es: 'Español',
    },
    theme: {
      toLight: 'Cambiar a tema claro',
      toDark: 'Cambiar a tema oscuro',
    },
    notFound: {
      title: 'Página no encontrada',
      description:
        'El código de estado HTTP que buscas no existe en esta referencia.',
      backHome: 'Volver a todos los códigos',
    },
    favorites: {
      title: 'Favoritos',
      subtitle: 'Tus códigos de estado HTTP guardados',
      filterLabel: 'Favoritos',
      empty: 'Aún no tienes códigos favoritos. Haz clic en la estrella de cualquier tarjeta para agregarlo a tu lista.',
      add: 'Agregar a favoritos',
      remove: 'Quitar de favoritos',
    },
    nav: {
      codes: (n: number) => `${n} códigos`,
      families: '5 familias',
    },
    hero: {
      badge: 'Referencia HTTP Interactiva — RFC 7231',
      title1: 'Códigos de Estado HTTP',
      title2: 'Explicados Visualmente',
      subtitle:
        'Diagramas animados de petición/respuesta, escenarios del mundo real y ejemplos de código listos para copiar para cada código HTTP que encontrarás.',
    },
    filter: {
      all: 'Todos los códigos',
      advanced: 'Filtros avanzados',
      method: 'Método',
      anyMethod: 'Cualquier método',
      clear: 'Limpiar filtros',
      results: (n: number) => `${n} código${n !== 1 ? 's' : ''} coincidente${n !== 1 ? 's' : ''}`,
      empty: 'Ningún código coincide con estos filtros',
    },
    search: {
      placeholder: 'Buscar por código, nombre o palabra clave...',
      results: (n: number, q: string) =>
        `${n} resultado${n !== 1 ? 's' : ''} para \u201c${q}\u201d`,
      empty: 'Ningún código coincide con tu búsqueda',
      clear: 'Limpiar búsqueda',
    },
    grid: {
      codes: (n: number) => `${n} códigos`,
    },
    exportData: {
      label: 'Exportar datos',
      download: (format: string) => `Descargar todos los códigos de estado en ${format}`,
    },
    footer: {
      label: 'HTTP Códigos — Referencia Interactiva',
      rfc: 'Basado en RFC 7231, RFC 7232, RFC 7233, RFC 7235',
    },
    properties: {
      methods: 'Métodos comunes',
      cacheable: 'Cacheable',
      notCacheable: 'No cacheable',
      cacheableHint: 'Las cachés pueden almacenarlo por defecto, sin cabeceras de vigencia explícitas (RFC 9110)',
      notCacheableHint: 'No se almacena por defecto; puede requerir cabeceras Cache-Control o Expires explícitas',
      idempotent: 'Idempotente',
      notIdempotent: 'No siempre idempotente',
      idempotentHint: 'Todos los métodos que suelen devolverlo son idempotentes, así que se puede reintentar la petición',
      notIdempotentHint: 'Algunos métodos que suelen devolverlo no son idempotentes (p. ej. POST, PATCH)',
    },
    detail: {
      allCodes: 'Todos los Códigos',
      previous: 'Anterior',
      next: 'Siguiente',
      useCase: 'Caso de uso:',
      tabs: {
        overview: 'Descripción',
        request: 'Ejemplos HTTP',
        tips: 'Consejos y Usos',
        demo: 'Demo en Vivo',
      },
      overview: {
        whatIs: (code: number, name: string) => `¿Qué es ${code} ${name}?`,
        scenario: 'Escenario del Mundo Real',
        quickLook: 'Vista Rápida — Intercambio HTTP',
      },
      request: {
        httpRequest: 'Petición HTTP',
        httpResponse: (code: number, name: string) =>
          `Respuesta HTTP — ${code} ${name}`,
        handleJS: 'Manejar en JavaScript / TypeScript',
        curl: 'Comando cURL',
      },
      tips: {
        bestPractices: 'Mejores Prácticas y Consejos',
        commonUseCases: 'Casos de Uso Comunes',
        relatedCodes: 'Códigos de Estado Relacionados',
      },
      demo: {
        requestTimeline: 'Línea de Tiempo de la Petición',
      },
      timeline: {
        clientPrepares: (method: string, path: string) =>
          `El cliente construye una petición ${method} a ${path}`,
        clientPreparesLabel: 'El cliente prepara la petición',
        sentOverNetwork: 'Petición enviada por TCP/IP',
        sentOverNetworkDetail:
          'La petición HTTP se serializa y se envía por la red al servidor.',
        serverReceives: 'El servidor recibe y enruta',
        serverReceivesDetail:
          'El servidor analiza la petición, la asigna a un manejador y comienza el procesamiento.',
        handlerSuccess: 'El manejador se ejecuta con éxito',
        handlerSuccessDetail:
          'La lógica de negocio se ejecuta sin errores. Los datos se recuperan o crean.',
        redirectDecision: 'Decisión de redirección tomada',
        redirectDecisionDetail:
          'El servidor determina que el recurso se encuentra en otra ubicación.',
        requestFails: 'Falla la validación de la petición',
        requestFailsDetail:
          'El servidor inspecciona la petición y encuentra un problema originado en el cliente.',
        serverError: 'Ocurre un error en el servidor',
        serverErrorDetail:
          'Una condición inesperada impide al servidor completar la petición.',
        responseLabel: (code: number, name: string) =>
          `Respuesta: ${code} ${name}`,
        responseDetail:
          'El servidor serializa y envía la respuesta HTTP de vuelta al cliente.',
        clientHandles: 'El cliente maneja la respuesta',
        clientHandlesSuccess:
          'El cliente analiza el cuerpo de la respuesta y actualiza la interfaz.',
        clientHandlesRedirect:
          'El cliente sigue el encabezado Location y realiza una nueva petición.',
        clientHandlesError:
          'El cliente analiza el error y muestra un mensaje adecuado al usuario.',
      },
      typeLabels: {
        success: 'Éxito',
        redirect: 'Redirección',
        info: 'Informativo',
        'client-error': 'Error del Cliente',
        'server-error': 'Error del Servidor',
      },
      codeExamples: {
        fetchFileName: 'fetchData.ts',
        typescript: 'TYPESCRIPT',
        bash: 'BASH',
        terminal: 'terminal',
        bodyPlaceholder: '// cuerpo de la petición aquí',
        redirectComment:
          '// El navegador sigue la redirección automáticamente\n    // Para manejo manual de redirección:',
        retryComment: '// Considera reintentar con backoff exponencial',
      },
    },
    requestFlow: {
      title: 'Flujo de Petición / Respuesta',
      replay: 'Reiniciar',
      client: 'CLIENTE',
      server: 'SERVIDOR',
      waiting: 'Esperando para enviar petición...',
      sending: 'Enviando petición al servidor...',
      processing: 'Servidor procesando',
      responding: 'Servidor enviando respuesta...',
      error: (name: string) => `Error: ${name}`,
      redirect: (location: string) => `Redirección → ${location}`,
      informational: (name: string) => `Informativo: ${name}`,
      success: (name: string) => `Éxito: ${name}`,
    },
    codeBlock: {
      request: 'PETICIÓN',
      response: 'RESPUESTA',
      copyCode: 'Copiar código',
    },
  },
} as const

export type Translations = (typeof translations)[Lang]

export function useTranslation(lang: Lang): Translations {
  return translations[lang] ?? translations.en
}

export function getAlternateLang(lang: Lang): Lang {
  return lang === 'en' ? 'es' : 'en'
}
