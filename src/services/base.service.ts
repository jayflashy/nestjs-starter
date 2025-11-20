import { Provider } from '@nestjs/common';
import { AppService } from 'src/app.service';

const services: Provider[] = [
    AppService
];

export default services;