






declare let module: NodeModule;

declare namespace __MetroModuleApi {
  interface RequireContext {
    
    keys(): string[];
    (id: string): unknown;
    <T>(id: string): T;
    
    id: string;
    
    resolve(id: string): string;
  }

  interface RequireFunction {
    


    (path: string): unknown;
    <T>(path: string): T;

    









    context(
      path: string,
      recursive?: boolean,
      filter?: RegExp,
      mode?: 'eager' | 'lazy-once' | 'lazy' | 'sync' | 'weak',
    ): RequireContext;
  }
}




declare namespace NodeJS {
  // eslint-disable-next-line @typescript-eslint/no-empty-object-type
  interface Require extends __MetroModuleApi.RequireFunction {}
}
declare let process: NodeJS.Process;

declare module '*.png';

declare module '*.svg' {
  import type React from 'react';
  import type { SvgProps } from 'react-native-svg';

  const content: React.FC<SvgProps>;
  export default content;
}
