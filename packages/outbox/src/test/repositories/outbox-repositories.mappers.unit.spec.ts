import { describe, it, expect } from '@jest/globals';
import {
  databaseMapper,
  EventQueueEntity,
  EventQueueModel,
  JobsOutboxEntity,
  JobsOutboxModel,
} from '@volontariapp/database';
import '../../repositories/index.js';

// No manual registerBidirectional here: importing the repositories must be enough,
// since some consumers (post-processors-runner user and social) load nothing else that registers them.
describe('outbox repositories mapper registration', () => {
  it('maps JobsOutboxModel to JobsOutboxEntity and back', () => {
    const model = new JobsOutboxModel();
    model.id = 'job-1';

    const entity = databaseMapper.map(model, JobsOutboxModel, JobsOutboxEntity);

    expect(entity).toBeInstanceOf(JobsOutboxEntity);
    expect(entity.id).toBe('job-1');
    expect(databaseMapper.map(entity, JobsOutboxEntity, JobsOutboxModel)).toBeInstanceOf(
      JobsOutboxModel,
    );
  });

  it('maps EventQueueModel to EventQueueEntity and back', () => {
    const model = new EventQueueModel();
    model.id = 'event-1';

    const entity = databaseMapper.map(model, EventQueueModel, EventQueueEntity);

    expect(entity).toBeInstanceOf(EventQueueEntity);
    expect(entity.id).toBe('event-1');
    expect(databaseMapper.map(entity, EventQueueEntity, EventQueueModel)).toBeInstanceOf(
      EventQueueModel,
    );
  });
});
