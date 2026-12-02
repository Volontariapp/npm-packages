import {
  BaseRepository,
  databaseMapper,
  JobsOutboxEntity,
  JobsOutboxModel,
  type JobType,
  type Repository,
} from '@volontariapp/database';
import type { DataSource } from 'typeorm';

// registered here so any consumer of this repository can map rows, whatever domain package it loads
databaseMapper.registerBidirectional(JobsOutboxEntity, JobsOutboxModel);

export class JobsOutboxRepository<K extends JobType = JobType> extends BaseRepository<
  JobsOutboxModel,
  JobsOutboxEntity<K>,
  string
> {
  constructor(dataSourceOrRepository: DataSource | Repository<JobsOutboxModel>) {
    if ('getRepository' in dataSourceOrRepository) {
      super(
        dataSourceOrRepository.getRepository(JobsOutboxModel),
        JobsOutboxEntity,
        JobsOutboxModel,
      );
    } else {
      super(dataSourceOrRepository, JobsOutboxEntity, JobsOutboxModel);
    }
  }
}
