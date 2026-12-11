import kue from 'kue';
import { expect } from 'chai';

import createPushNotificationsJobs from './8-job.js';

const queue = kue.createQueue();

describe('createPushNotificationsJobs()', function () {
  before(function () {
    queue.testMode.enter();
  });

  afterEach(function () {
    queue.testMode.clear();
  });

  after(function () {
    queue.testMode.exit();
  });

  it('Creates two new jobs in the queue.', function () {
    createPushNotificationsJobs(["hello", "world"], queue);

    expect(queue.testMode.jobs).to.have.lengthOf(2);
  });

  it('Displays an error message if jobs is not an array.', function () {
    const invalid = [{}, "hello", 42, true, null, undefined];

    invalid.forEach((input) => {
      expect(() => createPushNotificationsJobs(input, queue)).to.throw("Jobs is not an array");
    });
  });

  it('Does not create any job if the array is empty.', function () {
    createPushNotificationsJobs([], queue);

    expect(queue.testMode.jobs).to.have.lengthOf(0);
  });

  it('Creates a job of the right type.', function () {
    createPushNotificationsJobs(["holberton"], queue);

    expect(queue.testMode.jobs[0].type).to.deep.equal("push_notification_code_3");
  });

  it('Creates a job with the right data.', function () {
    createPushNotificationsJobs([{ message: "holberton" }], queue);

    expect(queue.testMode.jobs[0].data).to.deep.equal({ message: "holberton" });
  });
});
