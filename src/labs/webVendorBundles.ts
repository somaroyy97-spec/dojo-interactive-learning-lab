import { jqueryRaw, bootstrapCssRaw, bootstrapJsRaw } from 'virtual:dojo-web-vendors';
import type { WebPlaygroundLibrary } from '../types/lab';

export interface ResolvedVendorBundles {
  jqueryJs?: string;
  bootstrapCss?: string;
  bootstrapJs?: string;
}

/**
 * Returns locally bundled jQuery and Bootstrap assets served from installed npm packages
 * via the Vite virtual:dojo-web-vendors plugin. Imported lazily via dynamic import() so
 * initial homepage JS remains fast while Vite emits and precaches the chunk inside dist/sw.js.
 */
export function resolveVendorBundles(libraries: WebPlaygroundLibrary[]): ResolvedVendorBundles {
  const result: ResolvedVendorBundles = {};
  if (libraries.includes('jquery')) {
    result.jqueryJs = jqueryRaw;
  }
  if (libraries.includes('bootstrap')) {
    result.bootstrapCss = bootstrapCssRaw;
    result.bootstrapJs = bootstrapJsRaw;
  }
  return result;
}
