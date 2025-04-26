import { Injectable, Inject } from '@nestjs/common';
import { Enforcer } from 'casbin';
import { CASBIN_ENFORCER } from './casbin.constants';

@Injectable()
export class CasbinService {
  constructor(
    @Inject(CASBIN_ENFORCER) private readonly enforcer: Enforcer,
  ) {}

  async checkPermission(
    subject: string,
    object: string,
    action: string,
  ): Promise<boolean> {
    return this.enforcer.enforce(subject, object, action);
  }

  async addPolicy(subject: string, object: string, action: string) {
    return this.enforcer.addPolicy(subject, object, action, 'allow');
  }

  async removePolicy(subject: string, object: string, action: string) {
    return this.enforcer.removePolicy(subject, object, action, 'allow');
  }

  async getPolicies() {
    return this.enforcer.getPolicy();
  }

  async reloadPolicies() {
    await this.enforcer.loadPolicy();
  }
}