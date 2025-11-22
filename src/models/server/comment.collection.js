import { databases } from "./config";

export async function  commentCollection() {
    
    await databases.createCollection(process.env.NEXT_PUBLIC_APPWRITE_DATABASE_ID, "commentCollection","commentCollection",
        [
            Permission.read("any"),
            Permission.write("user"),
            Permission.update("user"),
            Permission.delete("user"),
            Permission.create("user"),
        ]
    )


    console.log("comment collection is created .. ");

    await Promise.all([
        databases.createStringAttribute(process.env.NEXT_PUBLIC_APPWRITE_DATABASE_ID,"commentCollection","content",10000,true),
        databases.createEnumAttribute(process.env.NEXT_PUBLIC_APPWRITE_DATABASE_ID,"commentCollection","type",["question","answer"],true),
        databases.createStringAttribute(process.env.NEXT_PUBLIC_APPWRITE_DATABASE_ID,"commentCollection","typeId",50,true),
        databases.createStringAttribute(process.env.NEXT_PUBLIC_APPWRITE_DATABASE_ID,"commentCollection","authorId",50,true),
    ])

    console.log("attributes created for comment collection .. ");
}