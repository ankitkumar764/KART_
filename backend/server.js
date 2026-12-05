// .env file padh ke saare values process.env mein daal do
// ye line sabse upar honi chahiye
import 'dotenv/config';

// apni banayi app aur DB connect wala function laao
import app from './src/app.js';
import { connectDB } from './src/config/db.js';

// .env mein PORT hai to wo lo, nahi to 5000
const PORT = process.env.PORT || 5000;

// pehle DB connect karo
connectDB().then(() => {
  // DB connect hone ke BAAD server start karo
  // port pe sunna shuru, aur message print
  app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
});





// SAME TARIKA HI TOH HAI BAS ASYNC AWAIT PROMISE KI JAGAH LAGA DIYA APAN NE

// const startServer = async () => {
//   await connectDB();                 // yahan ruko, jab tak DB connect na ho
//   app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
// };

// startServer();