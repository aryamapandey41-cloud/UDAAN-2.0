import dotenv from 'dotenv';
import { connectDB } from './config/db.js';
import Scheme from './models/Scheme.js';
import { initialSchemesData } from './controllers/schemeController.js';
import mongoose from 'mongoose';

dotenv.config();

const seedDatabase = async () => {
  try {
    await connectDB();
    console.log('[Seed] Checking schemes collection...');

    for (const schemeData of initialSchemesData) {
      const exists = await Scheme.findOne({ schemeId: schemeData.schemeId });
      if (!exists) {
        await Scheme.create(schemeData);
        console.log(`[Seed] Created scheme: ${schemeData.name} (${schemeData.schemeId})`);
      } else {
        console.log(`[Seed] Scheme already exists: ${schemeData.name} (${schemeData.schemeId})`);
      }
    }

    console.log('[Seed] Database seeding completed successfully.');
    await mongoose.connection.close();
    process.exit(0);
  } catch (error) {
    console.error(`[Seed Error] ${error.message}`);
    process.exit(1);
  }
};

seedDatabase();
