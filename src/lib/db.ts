const mongo_Url = process.env.MONGODB_URL 
import { connect } from "mongoose"
if(!mongo_Url) {
    console.log("monodb url is not defined")
}

let cache = global.mongoose
if(!cache){
    cache = global.mongoose = {conn:null, promise:null}
}

const connectToDB = async() =>{
    if(cache.conn){
        return cache.conn
    } 
    if(!cache.promise){
        cache.promise = connect(mongo_Url!).then((c)=>c.connection)
    }
    try{
       cache.conn = await cache.promise
    }catch(err){
      console.error("Error connecting to MongoDB", err);

    }

    return cache.conn
}

export default connectToDB;