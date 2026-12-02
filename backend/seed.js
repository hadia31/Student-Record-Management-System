require("dotenv").config();
const mongoose = require("mongoose");
const Student = require("./models/Student");

const students = [
  { studentName: "Ayesha Malik", rollNumber: "242201002", email: "ayesha.malik@gmail.com", department: "Computer Science", semester: 5, section: "A", contactNumber: "03011234567", address: "Islamabad" },
  { studentName: "Usman Tariq", rollNumber: "242201003", email: "usman.tariq@gmail.com", department: "Software Engineering", semester: 3, section: "B", contactNumber: "03021234567", address: "Lahore" },
  { studentName: "Fatima Noor", rollNumber: "242201004", email: "fatima.noor@gmail.com", department: "Computer Science", semester: 5, section: "B", contactNumber: "03031234567", address: "Rawalpindi" },
  { studentName: "Hamza Raza", rollNumber: "242201005", email: "hamza.raza@gmail.com", department: "Information Technology", semester: 4, section: "A", contactNumber: "03041234567", address: "Faisalabad" },
  { studentName: "Sana Iqbal", rollNumber: "242201006", email: "sana.iqbal@gmail.com", department: "Software Engineering", semester: 6, section: "A", contactNumber: "03051234567", address: "Multan" },
  { studentName: "Bilal Ahmed", rollNumber: "242201007", email: "bilal.ahmed@gmail.com", department: "Computer Science", semester: 2, section: "C", contactNumber: "03061234567", address: "Peshawar" },
  { studentName: "Maryam Shah", rollNumber: "242201008", email: "maryam.shah@gmail.com", department: "Information Technology", semester: 4, section: "B", contactNumber: "03071234567", address: "Sialkot" },
  { studentName: "Zain Abbas", rollNumber: "242201009", email: "zain.abbas@gmail.com", department: "Computer Science", semester: 7, section: "A", contactNumber: "03081234567", address: "Gujranwala" },
  { studentName: "Hira Khan", rollNumber: "242201010", email: "hira.khan@gmail.com", department: "Software Engineering", semester: 3, section: "A", contactNumber: "03091234567", address: "Quetta" },
];

const seed = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    let added = 0;
    for (const s of students) {
      const exists = await Student.findOne({ rollNumber: s.rollNumber });
      if (!exists) {
        await Student.create(s);
        added++;
      }
    }
    console.log(`${added} students added`);
  } catch (error) {
    console.error("Seed error:", error.message);
  } finally {
    await mongoose.disconnect();
  }
};

seed();
