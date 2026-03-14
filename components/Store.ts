// Shared state for GSAP to manipulate and React Three Fiber to read from
export const animProxy = {
  // Camera translation
  camX: 0,
  camY: 0,
  camZ: 14,
  
  // Camera target (where the camera is looking)
  lookX: 0,
  lookY: 0,
  lookZ: -6, 
  
  // Monitor appearance
  hdrMode: 0, 
  wireframeOp: 0, 
  rgbRingIntensity: 0.5,
  
  // Overall progress
  progress: 0, 
};
