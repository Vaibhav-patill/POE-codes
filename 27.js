const {MongoClient} =require("mongodb");
const url="mongodb://localhost:27017";
const client=new MongoClient(url);

async function run(){
    try{
        await client.connect();
        console.log("Connect to MongoDB");

        const db=client.db("studentDB");
        const collection=db.collection("students");

        const data={
            name:"Sanika",
            age:21,
            branch:"CSE",
            cgpa:8.69
        };
        const result=await collection.insertOne(data);
        console.log("Data Inserted:",result.insertedId);

    }
    catch(error){
        console.error(error);
    }
    finally{
        await client.close();
    }
}
run();