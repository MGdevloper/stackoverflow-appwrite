import { databases } from "./config";
import { questionCollection } from "./question.collection";
import { answerCollection } from "./answer.collection";
import { commentCollection } from "./comment.collection";
import { voteCollection } from "./vote.collection";
import { storageCreateorget } from "./storage.collection";

export default async function dbcreatorget() {
    try {
        await databases.get(process.env.NEXT_PUBLIC_APPWRITE_DATABASE_ID);
        console.log("Database already exists .. ");

    }
    catch (err) {

        try {

            await databases.create(process.env.NEXT_PUBLIC_APPWRITE_DATABASE_ID, "stackoverflowDB");

            console.log("Database created .. ");

            await Promise.all([
                questionCollection(),
                answerCollection(),
                commentCollection(),
                voteCollection(),
                storageCreateorget()
            ]);
            console.log("collaction and storage created..");
            console.log("database created..");

            

        } catch (error) {
            console.log("Error creating database:", error);
        }
    }
}