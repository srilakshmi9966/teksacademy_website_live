// /app/lib/lazyLoad.js
import dynamic from "next/dynamic";

// Automatically lazy-load a component from the components folder
export const lazyLoad = (componentName) =>
  dynamic(() => import(`@/app/components/${componentName}`), {
    ssr: false,
    loading: () => <p>Loading...</p>, // Optional fallback
  });
