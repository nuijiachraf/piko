// Global type declarations
declare global {
  interface Window {
    ethereum?: any;
  }
  
  namespace NodeJS {
    interface ProcessEnv {
      NEXT_PUBLIC_THX_RECEIVER?: string;
    }
  }
}

export {};
