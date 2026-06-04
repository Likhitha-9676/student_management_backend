const mongoose = require("mongoose");
const dotenv = require("dotenv");
const Enrollment = require("./models/Enrollment");

dotenv.config();

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB Connected"))
  .catch(err => console.log(err));

const seedData = [
  {
    studentId: "STU001",
    studentName: "Faridha Banu",
    email: "faridha@gmail.com",
    courseId: "COURSE001",
    courseName: "NodeJS",
    status: "Not Started"
  },
  {
    studentId: "STU002",
    studentName: "John",
    email: "john@gmail.com",
    courseId: "COURSE002",
    courseName: "ReactJS",
    status: "In Progress"
  }
];

const seedDB = async () => {
  try {
    await Enrollment.deleteMany();
    await Enrollment.insertMany(seedData);

    console.log("Sample Data Inserted Successfully");
    process.exit();
  } catch (error) {
    console.log(error);
    process.exit(1);
  }
};

seedDB();