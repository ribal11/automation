import { Module } from '@nestjs/common';
import { RulesService } from './rules.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Rule } from './entities/rule.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Rule])],
  providers: [RulesService],
  exports: [RulesService],
})
export class RulesModule {}
