import Service from '../models/Service.js';
import User from '../models/User.js';
import { env } from '../config/env.js';

const defaultServices = [
  {
    code: 'TOR',
    name: 'Transcript of Records',
    description: 'Official transcript request for undergraduate, graduate, and PhD records.'
  },
  {
    code: 'COE',
    name: 'Certificate of Enrollment',
    description: 'Proof that a student is currently enrolled in the institution.'
  },
  {
    code: 'COR',
    name: 'Certificate of Registration',
    description: 'Official registration form and enrollment record for the current term.'
  },
  {
    code: 'COG',
    name: 'Certificate of Grades',
    description: 'Official copy of grades for a selected academic period.'
  },
  {
    code: 'CVR',
    name: 'Certificate of Verification and Records',
    description: 'Registrar verification document for academic record checking.'
  }
];

export const seedCoreData = async () => {
  await Promise.all(
    defaultServices.map((service) =>
      Service.findOneAndUpdate({ code: service.code }, service, {
        upsert: true,
        new: true,
        setDefaultsOnInsert: true
      })
    )
  );

  if (!env.adminEmail || !env.adminPassword) {
    console.warn('ADMIN_EMAIL and ADMIN_PASSWORD are not set. Admin account was not seeded.');
    return;
  }

  const existingAdmin = await User.findOne({ email: env.adminEmail.toLowerCase() });

  if (!existingAdmin) {
    await User.create({
      name: 'System Administrator',
      email: env.adminEmail,
      password: env.adminPassword,
      role: 'admin'
    });
    console.log(`Admin account seeded: ${env.adminEmail}`);
  }
};

