import { ClassSerializerInterceptor, Type } from '@nestjs/common';
export default function MongooseClassSerializerInterceptor(classToIntercept: Type): typeof ClassSerializerInterceptor;
