// prisma/seed.ts
import { PrismaClient, Role } from '@prisma/client';
import { initialPollsData } from '../src/lib/data'; // Adjust path as necessary
import { hashPassword } from '../server/utils/auth'; // For hashing admin password

const prisma = new PrismaClient();

async function main() {
  console.log('Start seeding ...');

  // Clear existing data carefully for MongoDB
  // Note: For MongoDB, dropDatabase might be more common for a full reset in dev,
  // but selective deletion is safer and what Prisma offers directly.
  // Order matters to avoid issues with relations if they were enforced at DB level (less so in Mongo).
  await prisma.vote.deleteMany({});
  await prisma.pollOption.deleteMany({});
  await prisma.poll.deleteMany({});
  await prisma.user.deleteMany({}); 

  // Create a default admin user
  const adminPassword = await hashPassword('adminpassword'); // Change this in a real app
  const adminUser = await prisma.user.create({
    data: {
      email: 'admin@lga.com',
      name: 'LGA Administrator',
      password: adminPassword,
      role: Role.ADMIN,
    },
  });
  console.log(`Created admin user: ${adminUser.email} (ID: ${adminUser.id})`);
  
  // Create a default regular user
  const regularPassword = await hashPassword('userpassword');
  const regularUser = await prisma.user.create({
      data: {
          email: 'user@lga.com',
          name: 'Regular User',
          password: regularPassword,
          role: Role.USER,
      }
  });
  console.log(`Created regular user: ${regularUser.email} (ID: ${regularUser.id})`);


  for (const pollData of initialPollsData) {
    const author = pollData.authorEmail === adminUser.email ? adminUser : regularUser; // Assign based on email or default
    
    const createdAt = new Date();
    const endsAt = new Date(createdAt.getTime() + (pollData.endsInDays || 7) * 24 * 60 * 60 * 1000);

    const poll = await prisma.poll.create({
      data: {
        id: pollData.id, // Use predefined ID from initialPollsData (custom string ID)
        question: pollData.question,
        createdAt: createdAt,
        endsAt: endsAt,
        authorId: author.id, // This is an ObjectId from the created User
        options: {
          create: pollData.options.map(option => ({
            label: option.label,
            value: option.value, // This is the string value like "infrastructure_roads"
            // MongoDB will auto-generate an ObjectId for each PollOption
          })),
        },
      },
      include: {
        options: true, // To get the generated IDs for options
      },
    });
    console.log(`Created poll: "${poll.question}" (ID: ${poll.id}) by ${author.email}, ends at ${poll.endsAt.toISOString()}`);
    
    // Seed initial votes anonymously 
    for (const optionData of pollData.options) { // optionData is from initialPollsData
        if (optionData.votes > 0) {
            // Find the created PollOption in the database to get its ObjectId
            const createdPollOption = poll.options.find(opt => opt.value === optionData.value);
            if (createdPollOption) {
                for (let i = 0; i < optionData.votes; i++) {
                    await prisma.vote.create({
                        data: {
                            pollId: poll.id, // Custom string ID of the poll
                            votedOptionId: createdPollOption.id, // ObjectId of the PollOption
                            // userId: null, // For anonymous votes
                        }
                    });
                }
                 console.log(`Seeded ${optionData.votes} votes for option "${createdPollOption.label}" (ID: ${createdPollOption.id}) in poll "${poll.question}"`);
            } else {
                console.warn(`Could not find created PollOption for value "${optionData.value}" in poll "${poll.question}" during seeding votes.`);
            }
        }
    }
  }

  console.log('Seeding finished.');
}

main()
  .catch(e => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
