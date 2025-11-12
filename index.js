
const { MongoClient } = require('mongodb');


const client = new MongoClient('mongodb://localhost:27017');

async function run() {
  try {
  
    await client.connect();
    console.log(" Connected to MongoDB");

   
    const db = client.db('school');
    const students = db.collection('students');

    
    await students.deleteMany({});
    console.log("🧹 Collection cleared for fresh start");

   
    const insertResult = await students.insertMany([
      { name: 'Mohamed', age: 50, department: 'Computer Science' },
      { name: 'Hodan', age: 22, department: 'IT' },
      { name: 'Yusuf', age: 23, department: 'Software Engineering' },
      { name: 'Nimco', age: 21, department: 'Networking' },
      { name: 'Fartun', age: 20, department: 'Biology' } 
    ]);
    console.log("Students inserted:", insertResult.insertedCount);

  
    const allStudents = await students.find().toArray();
    console.log("📋 All Students:");
    console.table(allStudents);

   
    const updateAll = await students.updateMany({}, { $set: { department: "Updated Department" } });
    console.log(" All students updated:", updateAll.modifiedCount);


    const updateOne = await students.updateOne(
      { name: 'Fartun' },
      { $set: { age: 25, department: 'AI & Data Science' } }
    );
    console.log(" Updated one student (Fartun):", updateOne.modifiedCount);

    
    const deleteOne = await students.deleteOne({ name: 'Nimco' });
    console.log(" Deleted one student (Nimco):", deleteOne.deletedCount);


    const finalStudents = await students.find().toArray();
    console.log(" Final Students Data:");
    console.table(finalStudents);

  } catch (err) {
    console.error(" Error:", err);
  } finally {
    await client.close();
    console.log(" Connection closed");
  }
}


run();
