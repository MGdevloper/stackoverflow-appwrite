import { databases } from "./config.js";

export async function answerCollection() {

    await databases.createCollection(process.env.NEXT_PUBLIC_APPWRITE_DATABASE_ID, "answerCollection","answerCollection",
        [
            Permission.read("any"),
            Permission.write("user"),
            Permission.update("user"),
            Permission.delete("user"),
            Permission.create("user"),
        ]
    )

    console.log("answer collection is created .. ");
    await Promise.all([
        databases.createStringAttribute(process.env.NEXT_PUBLIC_APPWRITE_DATABASE_ID,"answerCollection","content",10000,true),
        databases.createStringAttribute(process.env.NEXT_PUBLIC_APPWRITE_DATABASE_ID,"answerCollection","questionId",50,true),
        databases.createStringAttribute(process.env.NEXT_PUBLIC_APPWRITE_DATABASE_ID,"answerCollection","authorId",50,true),
    ])
    console.log("attributes created for answer collection .. ");

    
    
}
