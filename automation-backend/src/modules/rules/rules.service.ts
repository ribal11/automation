import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Rule } from './entities/rule.entity';
import { EntityManager, Repository } from 'typeorm';

@Injectable()
export class RulesService {
  constructor(@InjectRepository(Rule) private ruleRepository: Repository<Rule>) {}
  async deleteAll(manager: EntityManager) {
    const repo = manager ? manager.getRepository(Rule) : this.ruleRepository;
    await repo.clear();
  }
}
