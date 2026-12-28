const mongoose = require("mongoose");

/* Numeric ids counted in the "counters" collection.
   Replaces mongoose-sequence, whose hooks do not run on mongoose 9, and keeps
   its document format so that existing counters carry on where they stopped. */
const counterSchema = new mongoose.Schema({
  id: { type: String, required: true },
  reference_value: { type: mongoose.Schema.Types.Mixed, default: null },
  seq: { type: Number, required: true },
});
counterSchema.index({ id: 1, reference_value: 1 }, { unique: true });

const Counter = mongoose.model("counter", counterSchema, "counters");

const nextValue = async (id, startAt) => {
  const counter = await Counter.findOneAndUpdate(
    { id, reference_value: null },
    [{ $set: { seq: { $ifNull: [{ $add: ["$seq", 1] }, startAt] } } }],
    { upsert: true, returnDocument: "after", updatePipeline: true }
  );
  return counter.seq;
};

module.exports = (schema, { id, inc_field, start_seq }) => {
  schema.pre("save", async function () {
    if (!this.isNew) return;
    try {
      this[inc_field] = await nextValue(id, start_seq);
    } catch (error) {
      // two first inserts at the same moment: the counter exists by now
      if (error.code !== 11000) throw error;
      this[inc_field] = await nextValue(id, start_seq);
    }
  });
};
