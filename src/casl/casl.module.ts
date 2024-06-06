import { Module, Global } from '@nestjs/common';

import { CaslAbilityFactory } from '@Acl/casl-ability.factory';

@Global()
@Module({
    providers: [
        CaslAbilityFactory,
    ],
    exports: [
        CaslAbilityFactory,
    ]
})
export class CaslModule { }