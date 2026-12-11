import type { WebPlaygroundProgramDef } from '../types/lab';
import { DOM_WEB_PROGRAMS } from './webdev/domPrograms';
import { JQUERY_WEB_PROGRAMS } from './webdev/jqueryPrograms';
import { VANILLA_WEB_PROGRAMS } from './webdev/vanillaPrograms';
import { BOOTSTRAP_WEB_PROGRAMS } from './webdev/bootstrapPrograms';
import { buildDownloadableHtml } from './webPlaygroundBuilder';

const RAW_WEB_DEV_PROGRAMS: WebPlaygroundProgramDef[] = [
  ...DOM_WEB_PROGRAMS,
  ...JQUERY_WEB_PROGRAMS,
  ...VANILLA_WEB_PROGRAMS,
  ...BOOTSTRAP_WEB_PROGRAMS,
];

export const WEB_DEV_PROGRAMS: WebPlaygroundProgramDef[] = RAW_WEB_DEV_PROGRAMS.map((program) => ({
  ...program,
  referenceCode: buildDownloadableHtml(
    program,
    program.starterHtml,
    program.starterCss,
    program.starterJs
  ),
}));
