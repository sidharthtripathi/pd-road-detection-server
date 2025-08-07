import { Client, Storage, ID } from 'appwrite';
const APPWRITE_ENDPOINT = process.env.NEXT_PUBLIC_APPWRITE_ENDPOINT as string
const APPWRITE_PROJECT_ID = process.env.NEXT_PUBLIC_APPWRITE_PROJECT_ID as string
export const IMG_BUCKET_ID = process.env.NEXT_PUBLIC_IMG_BUCKET_ID as string
export const VID_BUCKET_ID = process.env.NEXT_PUBLIC_VID_BUCKET_ID as string
console.log(APPWRITE_ENDPOINT,"is endpoint")
const client = new Client()
  .setEndpoint(APPWRITE_ENDPOINT)
  .setProject(APPWRITE_PROJECT_ID);
export const storage = new Storage(client);
