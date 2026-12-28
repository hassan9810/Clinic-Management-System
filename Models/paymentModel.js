const mongoose = require("mongoose");
const validator = require("mongoose-validator");


const emailValidator = [
  validator({
    validator: "isEmail",
    message: "Email should be in the format of example@domain.com",
  }),
];


const paymentSchema = new mongoose.Schema({
  invoice_id: {
    type: String,
    ref: "invoice",
    required: [true, "Invoice id is required"],
  },
  amount: {
    type: Number,
    required: [true, "Amount is required"],
  },
  // the full card number and the CVC must never be stored
  card_last4: { type: String },
  email: {
    type: String,
    required: [true, "Email is required"],
    validate: emailValidator,
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

const Payment = mongoose.model("payment", paymentSchema);

module.exports = Payment;
