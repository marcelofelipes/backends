// casbin.constants.ts
export const CASBIN_MODULE_OPTIONS = 'CASBIN_MODULE_OPTIONS';
export const CASBIN_ENFORCER = 'CASBIN_ENFORCER';

// casbin.decorators.ts
import { SetMetadata } from '@nestjs/common';

export const CheckPolicies = (...policies: string[]) =>
  SetMetadata('policies', policies);