export const mobileAdBlockConfig = {
  // Detección específica para navegadores móviles
  mobileBrowsers: [
    'Chrome Mobile',
    'Mobile Safari',
    'Samsung Browser',
    'UC Browser',
    'Opera Mobile',
    'Android Browser'
  ],
  
  // Técnicas de detección móvil
  detectionMethods: {
    viewportAnalysis: true,
    touchEventMonitoring: true,
    batteryStatusCheck: true,
    networkInformation: true,
    deviceMemoryCheck: true,
    hardwareConcurrency: true
  },
  
  // URLs de ads móviles para testing
  mobileAdUrls: [
    'https://googleads.g.doubleclick.net/pagead/id',
    'https://securepubads.g.doubleclick.net/gampad/ads',
    'https://cdn.adnxs.com/mobile',
    'https://ib.adnxs.com/mobile'
  ],
  
  // Mensajes para móvil
  mobileMessages: {
    title: "🔒 Bloqueador Detectado",
    message: "Para una experiencia completa en móvil, considera desactivar tu bloqueador de anuncios.",
    buttonText: "Entendido"
  }
};