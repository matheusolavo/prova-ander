import { Injectable } from '@nestjs/common';
import { SequelizeOptionsFactory, SequelizeModuleOptions } from '@nestjs/sequelize';

@Injectable()
export class SequelizeConfigService implements SequelizeOptionsFactory {

  createSequelizeOptions(): SequelizeModuleOptions {
    return {
      dialect: 'mysql', 
      host: 'localhost',
      port: 3306,
      username: 'root',
      password: '',
      database: 'meubanco',
      autoLoadModels: true,
      synchronize: true,
    };
  }
}