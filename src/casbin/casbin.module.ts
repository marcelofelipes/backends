import { DynamicModule, Module } from '@nestjs/common';
import { CasbinService } from './casbin.service';
import { PrismaModule } from '../prisma/prisma.module';
import { newEnforcer } from 'casbin';
import { PrismaAdapter } from 'casbin-prisma-adapter';
import { PrismaService } from '../prisma/prisma.service';

@Module({})
export class CasbinModule {
  static forRootAsync(): DynamicModule {
    return {
      module: CasbinModule,
      imports: [PrismaModule],
      providers: [
        {
          provide: 'CASBIN_ENFORCER',
          useFactory: async (prisma: PrismaService) => {
            const adapter = await PrismaAdapter.newAdapter(prisma);
            const enforcer = await newEnforcer('casbin/model.conf', adapter);
            await enforcer.loadPolicy();
            return enforcer;
          },
          inject: [PrismaService],
        },
        CasbinService,
      ],
      exports: [CasbinService],
    };
  }
}