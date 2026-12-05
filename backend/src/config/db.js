// Mongoose library laao, ye MongoDB se baat karne ke kaam aati hai
import mongoose from 'mongoose';

// DB connect karne ka function banao, export isliye ki dusri file use kar sake
// async isliye ki andar await use karna hai

export const connectDB = async () => {

    try {
    // .env se connection string leke Atlas se connect karo
    // await = connect hone tak ruko
    await mongoose.connect(process.env.MONGO_URI);


    // connect ho gaya to ye message dikhao


    console.log('MongoDB connected');

    
  } catch (err) {
    // connect nahi hua (galat password, network issue) to error dikhao
    console.error('DB connection failed:', err.message);

    // program band kar do, bina DB ke server chalane ka fayda nahi
    process.exit(1);
  }
};