import { getVehicleTypeBySlug } from '../src/services/vehicleTypeService.js';
import 'dotenv/config';

if (!process.env.VITE_SUPABASE_URL || !process.env.VITE_SUPABASE_ANON_KEY) {
  throw new Error('Set VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY in .env');
}

async function test() {
  console.log('Testing getVehicleTypeBySlug for mercedes-e350...');
  try {
    const result = await getVehicleTypeBySlug('mercedes-e350');
    console.log('Result:', JSON.stringify(result, null, 2));
  } catch (err) {
    console.error('Thrown error:', err);
  }
}

test();
