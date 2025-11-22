
import { Client, Account, ID, Databases, Avatars } from 'appwrite';
const client = new Client();

client
    .setEndpoint(process.env.NEXT_PUBLIC_APPWRITE_ENDPOINT) 
    .setProject(process.env.NEXT_PUBLIC_APPWRITE_PROJECT_ID)
;

const account = new Account(client);


let database=new Databases(client);


let avatars=new Avatars(client);

let storage=new Storage(client);

// console.log(res);
