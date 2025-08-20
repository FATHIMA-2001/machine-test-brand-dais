const mongoose = require('mongoose')

const customerSchema = new mongoose.Schema({
  id: {
    type: Number,
    required: true,
    unique: true
  },
  customer: {
    type: String,
    required: true
  },
  company: {
    type: String,
    required: true
  },
  email: {
    type: String,
    required: true,
    unique: true
  },
  phone: {
    type: Number
  },
  value: {
    type: Number
  },
  tags: {
    type: String
  },
  source: {
    type: String
  },
  status: {
    type: String
  },
  time: {
    type: Date,
    default: Date.now
  },
  image: {
    type: String
  }
})

const customers = mongoose.model("customers", customerSchema)

module.exports = customers
