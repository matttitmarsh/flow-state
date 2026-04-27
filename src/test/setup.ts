import '@testing-library/jest-dom/vitest'

// jsdom does not implement window.scrollTo. Suppress the noise.
window.scrollTo = () => undefined
