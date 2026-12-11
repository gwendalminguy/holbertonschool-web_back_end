function createPushNotificationsJobs(jobs, queue) {
  // Create and add each job from 'jobs' to 'queue'
  if (!Array.isArray(jobs)) {
    throw new Error("Jobs is not an array");
  }

  jobs.forEach(function(current) {
    const job = queue.create("push_notification_code_3", current);

    job.save((err) => {
      if (!err) {
        console.log(`Notification job created: ${job.id}`);
      }
    });

    job.on("complete", () => {
      console.log(`Notification job ${job.id} completed`);
    });

    job.on("failed", (err) => {
      console.log(`Notification job ${job.id} failed: ${err}`);
    });

    job.on("progress", (progress, data) => {
      console.log(`Notification job ${job.id} ${progress}% complete`);
    });
  });
}

export default createPushNotificationsJobs;
