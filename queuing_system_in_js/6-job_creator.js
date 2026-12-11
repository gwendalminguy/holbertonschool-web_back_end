import kue from "kue";

const push_notification_code = kue.createQueue();

const job_data = {
  phoneNumber: "0123456789",
  message: "Hello World",
}

const job = push_notification_code.create("push_notification_code", job_data)

job.save((err) => {
  if (!err) {
    console.log(`Notification job created: ${job.id}`);
  }
});

job.on("complete", () => {
  console.log("Notification job completed");
});

job.on("failed", () => {
  console.log("Notification job failed");
});
