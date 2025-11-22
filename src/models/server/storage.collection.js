import { ST } from "next/dist/shared/lib/utils";
import { databases,storage } from "./config";
import { Permission } from "appwrite";

export async function storageCreateorget(){
    try{
        await storage.getBucket("QestionAttachmentBucket");
        console.log("QestionAttachmentBucket already exists .. ");
    }
    catch(err){
        await storage.createBucket("QestionAttachmentBucket","QestionAttachmentBucket",[
            Permission.read("any"),
            Permission.write("user"),
            Permission.read("user"),
            Permission.write("user"),
            Permission.update("user"),
            Permission.delete("user"),
            
        ],false,undefined,undefined,["jpg","png","jpeg","gif","jpeg","webp","heic"]);

        console.log("storage created..");
        
    }
}