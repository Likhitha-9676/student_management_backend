const mongoose = require("mongoose");

const enrollmentSchema = new mongoose.Schema(
  {
    studentId: {
      type: String,
      required: true
    },

    studentName: {
      type: String,
      required: true
    },

    email: {
      type: String,
      required: true
    },

    courseId: {
      type: String,
      required: true
    },

    courseName: {
      type: String,
      required: true
    },

    status: {
      type: String,
      enum: ["Not Started", "In Progress", "Completed"],
      default: "Not Started"
    }
  },
  {
    timestamps: true
  }
);

module.exports = mongoose.model("Enrollment", enrollmentSchema);