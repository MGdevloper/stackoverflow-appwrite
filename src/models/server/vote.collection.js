import { databases } from "./config";

export async function voteCollection() {
    await databases.createCollection(process.env.NEXT_PUBLIC_APPWRITE_DATABASE_ID, "voteCollection","voteCollection",
        [
            Permission.read("any"),
            Permission.write("user"),
            Permission.update("user"),
            Permission.delete("user"),
            Permission.create("user"),
        ]
    )

    console.log("votecollection created..")
    
    await Promise.all([
        databases.createEnumAttribute(process.env.NEXT_PUBLIC_APPWRITE_DATABASE_ID,"voteCollection","type",["question","answer"],true),
        databases.createStringAttribute(process.env.NEXT_PUBLIC_APPWRITE_DATABASE_ID,"voteCollection","typeId",50,true),    
        databases.createEnumAttribute(process.env.NEXT_PUBLIC_APPWRITE_DATABASE_ID,"voteCollection","voteStatus",["upvote","downvote"],true),
        databases.createStringAttribute(process.env.NEXT_PUBLIC_APPWRITE_DATABASE_ID,"voteCollection","voteById",50,true),
    ])

    console.log("attributes created for vote collection .. ");

    
}