import {MongoClient, ObjectId} from "mongodb"

const client = new MongoClient("mongodb+srv://admin:admin@hibridas-clase.zemfk6l.mongodb.net/")
const db = client.db("AH20233AV")

export async function getRecetas() {
  await client.connect()
  return db.collection("panaderia").find().toArray()
}

export async function getRecetaById(id) {
  await client.connect()
  return db.collection("panaderia").findOne({_id: new ObjectId(id)})
}