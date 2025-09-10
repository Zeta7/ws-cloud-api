import * as mongoose from 'mongoose';
import * as dotenv from 'dotenv';
import * as bcrypt from 'bcrypt';

import { UserSchema } from '../users/schemas/user.schema';
dotenv.config();

async function seed() {
  const DB = process.env.DB_URL!;
  await mongoose.connect(DB);

  const User = mongoose.model('User', UserSchema);
  const username = 'admin';
  const exists = await User.findOne({ username }).exec();

  if (exists) {
    console.log('admin already exists');
    process.exit(0);
  }

  const hash = await bcrypt.hash('password', 10);

  await User.create({ username, password: hash });
  console.log('seeded username: admin / password: admin');
  process.exit(0);
}

seed().catch((e) => {
  console.error(e);
  process.exit(1);
});
