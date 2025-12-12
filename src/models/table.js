import { mongoose } from "./index.js";

const tableSchema = new mongoose.Schema({
  productName: {
    type: String,
    required: [true, "Product Name is Required"],
  },
  productDescription: {
    type: String,
    required: [true, "Product Description is Required"],
  },
  price: {
    type: String,
    required: [true, "Price is Required"],
  },
  department: {
    type: String,
    required: [true, "Department is Required"],
  },
  product: {
    type: String,
    required: [true, "Product is Required"],
  },
  productMaterial: {
    type: String,
    required: [true, "Product Material is Required"],
  },
  isbn: {
    type: String,
    required: [true, "IsBn is required"],
  },
}, {
    collection:"reactTable",
    versionKey:false
});

const tableData = new mongoose.model("reactTable", tableSchema);

export default tableData;
