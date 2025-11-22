import { IndexType, Permission } from "node-appwrite";
import { databases } from "./config";

export async function questionCollection() {

    await databases.createCollection(process.env.NEXT_PUBLIC_APPWRITE_DATABASE_ID, "questionCollection", "questionCollection",
        [
            Permission.read("any"),
            Permission.write("user"),
            Permission.update("user"),
            Permission.delete("user"),
            Permission.create("user"),
        
        ]
    )

    console.log("qestion collection is created .. ");
    
    await Promise.all([
        databases.createStringAttribute(process.env.NEXT_PUBLIC_APPWRITE_DATABASE_ID,"questionCollection","title",100,true,),
        databases.createStringAttribute(process.env.NEXT_PUBLIC_APPWRITE_DATABASE_ID,"questionCollection","content",10000,true),
        databases.createStringAttribute(process.env.NEXT_PUBLIC_APPWRITE_DATABASE_ID,"questionCollection","authorId",50,true),
        databases.createStringAttribute(process.env.NEXT_PUBLIC_APPWRITE_DATABASE_ID,"questionCollection","tags",50,false,undefined,true),
        databases.createStringAttribute(process.env.NEXT_PUBLIC_APPWRITE_DATABASE_ID,"questionCollection","attachmentId",50,true,undefined,true),
    ])

    console.log("attributes created for question collection .. ");

    await Promise.all([

        await databases.createIndex(process.env.NEXT_PUBLIC_APPWRITE_DATABASE_ID,"questionCollection",'title',IndexType.Fulltext,['title'],['asc']),
        await databases.createIndex(process.env.NEXT_PUBLIC_APPWRITE_DATABASE_ID,"questionCollection",'content',IndexType.Fulltext,['content'],['asc']),
    ])

    console.log("indexes created for question collection .. ");
    
    
    
    
}
