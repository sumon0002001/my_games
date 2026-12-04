import { NextResponse } from "next/server";
import { z } from "zod";
import bcrypt from "bcryptjs";
import { db } from "@/lib/db";
import { createSession } from "@/lib/session";

const schema=z.object({username:z.string().trim().min(3).max(20).regex(/^[a-zA-Z0-9_]+$/),email:z.email().max(254),password:z.string().min(8).max(72)});
export async function POST(req:Request){
 try{
  const parsed=schema.safeParse(await req.json());if(!parsed.success)return NextResponse.json({error:"Enter a valid username, email and password (8–72 characters)."}, {status:400});
  const {username,email,password}=parsed.data;
  const exists=await db.user.findFirst({where:{OR:[{username},{email:email.toLowerCase()}]}});
  if(exists)return NextResponse.json({error:"That username or email is already registered."},{status:409});
  const user=await db.user.create({data:{username,email:email.toLowerCase(),passwordHash:await bcrypt.hash(password,12)},select:{id:true,username:true}});
  await createSession(user);return NextResponse.json({user});
 }catch{return NextResponse.json({error:"Could not create account. Please try again."},{status:500});}
}
