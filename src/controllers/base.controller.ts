import { Type } from '@nestjs/common';
import { AppController } from 'src/app.controller';

const controllers: Type<any>[] = [
    AppController
];

export default controllers;