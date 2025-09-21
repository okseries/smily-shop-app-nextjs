// Utilidad para limpiar localStorage y cache
export const limpiarCache = () => {
  if (typeof window !== 'undefined') {
    // Limpiar localStorage
    localStorage.clear();
    
    // Limpiar sessionStorage
    sessionStorage.clear();
    
    console.log('Cache y localStorage limpiados');
  }
};