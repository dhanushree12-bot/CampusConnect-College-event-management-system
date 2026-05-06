const cron = require('node-cron');
const Opportunity = require('./models/Opportunity');

const startScheduler = () => {
  // Runs every hour
  cron.schedule('0 * * * *', async () => {
    const now = new Date();
    const in24h = new Date(now.getTime() + 24 * 60 * 60 * 1000);

    // Mark expired (past 24h after deadline)
    await Opportunity.updateMany(
      { deadline: { $lt: new Date(now - 24 * 60 * 60 * 1000) }, isActive: true },
      { isActive: false }
    );

    // Log upcoming deadlines (extend with nodemailer for email reminders)
    const upcoming = await Opportunity.find({
      deadline: { $gte: now, $lte: in24h },
      reminderSent: false,
      isActive: true
    });

    for (const opp of upcoming) {
      console.log(`Reminder: "${opp.title}" deadline is within 24 hours`);
      opp.reminderSent = true;
      await opp.save();
    }
  });
};

module.exports = startScheduler;
