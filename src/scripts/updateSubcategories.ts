// src/scripts/updateSubcategories.ts
import { connect, connection, Types } from 'mongoose';
import { config } from 'dotenv';
import { SubcategorySchema, SubcategoryDocument } from '../subcategories/subcategories.schema';

config(); // Load .env variables

const imageUrlsMain3: string[] = [
  "https://pepagora.s3.ap-south-1.amazonaws.com/assets/category/automotive-and-transport/passenger-vehicles.jpg",
  "https://pepagora.s3.ap-south-1.amazonaws.com/assets/category/automotive-and-transport/commercial-vehicles.jpg",
  "https://pepagora.s3.ap-south-1.amazonaws.com/assets/category/automotive-and-transport/electric-vehicles-(evs).jpg",
  "https://pepagora.s3.ap-south-1.amazonaws.com/assets/category/automotive-and-transport/two-wheelers.jpg",
  "https://pepagora.s3.ap-south-1.amazonaws.com/assets/category/automotive-and-transport/three-wheelers.jpg",
  "https://pepagora.s3.ap-south-1.amazonaws.com/assets/category/automotive-and-transport/used-and-refurbished-vehicles.jpg",
  "https://pepagora.s3.ap-south-1.amazonaws.com/assets/category/automotive-and-transport/vehicle-spare-parts.jpg",
  "null", // Engine Components
  "https://pepagora.s3.ap-south-1.amazonaws.com/assets/category/automotive-and-transport/transmission-and-drivetrain-parts.jpg",
  "https://pepagora.s3.ap-south-1.amazonaws.com/assets/category/automotive-and-transport/brakes-suspension-and-steering-systems.jpg",
  "https://pepagora.s3.ap-south-1.amazonaws.com/assets/category/automotive-and-transport/vehicle-electrical-systems.jpg",
  "https://pepagora.s3.ap-south-1.amazonaws.com/assets/category/automotive-and-transport/lighting-and-signaling-devices.jpg",
  "https://pepagora.s3.ap-south-1.amazonaws.com/assets/category/automotive-and-transport/vehicle-body-parts-and-accessories.jpg",
  "https://pepagora.s3.ap-south-1.amazonaws.com/assets/category/automotive-and-transport/wheels-tyres-and-tubes.jpg",
  "https://pepagora.s3.ap-south-1.amazonaws.com/assets/category/automotive-and-transport/lubricants-and-automotive-fluids.jpg",
  "https://pepagora.s3.ap-south-1.amazonaws.com/assets/category/automotive-and-transport/vehicle-batteries.jpg",
  "https://pepagora.s3.ap-south-1.amazonaws.com/assets/category/automotive-and-transport/automotive-tools-and-equipment.jpg",
  "https://pepagora.s3.ap-south-1.amazonaws.com/assets/category/automotive-and-transport/vehicle-diagnostics-and-testing-equipment.jpg",
  "https://pepagora.s3.ap-south-1.amazonaws.com/assets/category/automotive-and-transport/garage-and-workshop-equipment.jpg",
  "null", // Vehicle Security Systems
  "https://pepagora.s3.ap-south-1.amazonaws.com/assets/category/automotive-and-transport/gps-and-navigation-devices.jpg",
  "https://pepagora.s3.ap-south-1.amazonaws.com/assets/category/automotive-and-transport/car-care-and-cleaning-products.jpg",
  "https://pepagora.s3.ap-south-1.amazonaws.com/assets/category/automotive-and-transport/vehicle-interiors-and-seat-covers.jpg",
  "https://pepagora.s3.ap-south-1.amazonaws.com/assets/category/automotive-and-transport/audio-and-infotainment-systems.jpg",
  "https://pepagora.s3.ap-south-1.amazonaws.com/assets/category/automotive-and-transport/tyre-retreading-and-recycling.jpg",
  "https://pepagora.s3.ap-south-1.amazonaws.com/assets/category/automotive-and-transport/vehicle-inspection-and-certification-services.jpg",
  "https://pepagora.s3.ap-south-1.amazonaws.com/assets/category/automotive-and-transport/vehicle-leasing-and-rental-services.jpg",
  "https://pepagora.s3.ap-south-1.amazonaws.com/assets/category/automotive-and-transport/vehicle-logistics-and-transportation.jpg",
  "https://pepagora.s3.ap-south-1.amazonaws.com/assets/category/automotive-and-transport/fleet-management-solutions.jpg",
  "https://pepagora.s3.ap-south-1.amazonaws.com/assets/category/automotive-and-transport/automobile-dealerships.jpg",
  "https://pepagora.s3.ap-south-1.amazonaws.com/assets/category/automotive-and-transport/vehicle-insurance-and-financing.jpg",
  "https://pepagora.s3.ap-south-1.amazonaws.com/assets/category/automotive-and-transport/road-safety-equipment.jpg",
  "https://pepagora.s3.ap-south-1.amazonaws.com/assets/category/automotive-and-transport/automobile-design-and-prototyping.jpg",
  "https://pepagora.s3.ap-south-1.amazonaws.com/assets/category/automotive-and-transport/automobile-repair-and-maintenance-services.jpg"
];

const mappedParentId = '689a285bf2641797287c13ab';

async function updateSubcategories() {
  try {
    // 1. Connect to MongoDB
    const mongoUri = process.env.MONGO_URI;
    if (!mongoUri) {
      throw new Error('MONGO_URI environment variable is not defined');
    }
    await connect(mongoUri, { dbName: 'pepDev' });
    console.log('✅ Connected to MongoDB');

    // 2. Get Model
    const SubcategoryModel = connection.model<SubcategoryDocument>(
      'subcategories', // Collection name
      SubcategorySchema as any // Cast to any to resolve type mismatch
    );

    // 3. Fetch matching subcategories
    const subcategories = await SubcategoryModel.find({
      mappedParent: new Types.ObjectId(mappedParentId)
    }).exec();

    if (!subcategories.length) {
      console.log('⚠️ No subcategories found for given mappedParent');
      return;
    }

    // 4. Update each with image URL
    const updates = subcategories.map((subcat, index) => {
      const imgUrl = imageUrlsMain3[index % imageUrlsMain3.length];
      return SubcategoryModel.updateOne(
        { _id: subcat._id },
        { $set: { sub_cat_img_url: imgUrl } }
      ).exec();
    });

    await Promise.all(updates);
    console.log(`✅ Updated ${subcategories.length} documents successfully`);
  } catch (err) {
    console.error('❌ Error updating subcategories:', err);
  } finally {
    await connection.close();
    console.log('🔌 MongoDB connection closed');
  }
}

updateSubcategories();
