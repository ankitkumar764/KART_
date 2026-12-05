// Mongoose laao, schema aur model banane ke liye
import mongoose from 'mongoose';

// Schema = naksha: ek Product mein kaun kaun si fields hongi aur unke rules kya hain
const productSchema = new mongoose.Schema(
  {
    // Product ka naam
    title: {
      type: String,      // text hona chahiye
      required: true,    // zaroori hai, bina iske save nahi hoga
      trim: true,        // aage peeche ke extra spaces hata do
    },

    // Product ke baare mein detail
    description: {
      type: String,
      required: true,
    },

    // Price (number hi hoga)
    price: {
      type: Number,
      required: true,
      min: 0,            // negative price nahi ho sakta
    },

    // Category, jaise "Electronics", "Books"
    category: {
      type: String,
      required: true,
    },

    // Image ka URL (link), zaroori nahi, nahi diya to khali rahega
    image: {
      type: String,
      default: '',
    },

    // Kitna maal bacha hai
    stock: {
      type: Number,
      required: true,
      min: 0,            // stock negative nahi ho sakta
      default: 0,        // nahi diya to 0
    },
  },
  {
    // createdAt aur updatedAt apne aap ban jayenge
    timestamps: true,
  }
);

// Schema se Model banao. 'Product' naam se
// MongoDB mein collection ka naam apne aap "products" ban jayega (chhota aur plural)
const Product = mongoose.model('Product', productSchema);

// Export karo taaki controller aur seed file use kar sakein
export default Product;










// (((AGAR TUJHE TERE COLECTION KA NAAM KHUD SE LIKHNA HAI TOH YE CODE LIKH )))


// import mongoose from 'mongoose';

// const productSchema = new mongoose.Schema(
//   {
//     title: { type: String, required: true, trim: true },
//     description: { type: String, required: true },
//     price: { type: Number, required: true, min: 0 },
//     category: { type: String, required: true },
//     image: { type: String, default: '' },
//     stock: { type: Number, required: true, min: 0, default: 0 },
//   },
//   {
//     timestamps: true,
//   }
// );

// // 1st: model ka naam (code mein use hota hai)
// // 2nd: schema
// // 3rd: collection ka naam (MongoDB mein yahi naam dikhega)
// const Product = mongoose.model('Product', productSchema, 'my_products');

// export default Product;