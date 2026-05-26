const mongoose = require('mongoose');
const dotenv = require('dotenv');
const path = require('path');

dotenv.config({ path: path.join(__dirname, 'config', 'config.env') });

const connectDatabase = require('./config/database');
const User = require('./models/userModel');
const Product = require('./models/productModel');
async function seed() {
  try {
    connectDatabase();
    await new Promise((resolve) => mongoose.connection.once('open', resolve));

    let admin = await User.findOne({ email: 'isha6541@gmail.com' });
    if (!admin) {
      admin = await User.create({
        name: 'Neha',
        email: 'isha6541@gmail.com',
        gender: 'Female',
        password: 'isha@123',
        role: 'admin',
        avatar: {
          public_id: 'seed_admin',
          url: 'https://res.cloudinary.com/demo/image/upload/sample.jpg',
        },
      });
      console.log('Admin user created: admin@example.com / Admin@1234');
    } else {
      console.log('Admin user already exists');
    }

    const count = await Product.countDocuments();
    if (count === 0) {
      const sampleProducts = [
        {
          name: 'Sample Phone',
          description: 'Demo smartphone',
          highlights: ['Great battery', 'Fast CPU'],
          specifications: [
            { title: 'Display', description: '6.5 inch' },
            { title: 'RAM', description: '6GB' },
          ],
          price: 14999,
          cuttedPrice: 16999,
          images: [
            { public_id: 'p1', url: 'https://via.placeholder.com/600x600?text=Phone' },
          ],
          brand: {
            name: 'DemoBrand',
            logo: { public_id: 'b1', url: 'https://via.placeholder.com/120x60?text=Brand' },
          },
          category: 'electronics',
          stock: 25,
          warranty: 1,
          user: admin._id,
        },
        {
          name: 'Sample Headphones',
          description: 'Wireless over-ear',
          highlights: ['Noise canceling', '20h battery'],
          specifications: [
            { title: 'Type', description: 'Over-Ear' },
            { title: 'Connectivity', description: 'Bluetooth 5.0' },
          ],
          price: 2999,
          cuttedPrice: 3999,
          images: [
            { public_id: 'p2', url: 'https://via.placeholder.com/600x600?text=Headphones' },
          ],
          brand: {
            name: 'AudioMax',
            logo: { public_id: 'b2', url: 'https://via.placeholder.com/120x60?text=Audio' },
          },
          category: 'electronics',
          stock: 50,
          warranty: 1,
          user: admin._id,
        },
      ];

      await Product.insertMany(sampleProducts);
      console.log('Inserted sample products');
    } else {
      console.log('Products already exist');
    }

    console.log('Seeding complete');
    process.exit(0);
  } catch (err) {
    console.error('Seeding failed', err);
    process.exit(1);
  }
}

module.exports=seed;





