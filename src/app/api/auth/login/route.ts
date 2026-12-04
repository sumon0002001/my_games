import { NextResponse } from "next/server";
import { z } from "zod";
import bcrypt from "bcryptjs";
import { db } from "@/lib/db";
import { createSession } from "@/lib/session";
const schema=z.object({email:z.email(),password:z.string().min(1).max(72)});
export async function POST(req:Request){
 try{
  const parsed=schema.safeParse(await req.json());if(!parsed.success)return NextResponse.json({error:"Enter a valid email and password."},{status:400});
  const user=await db.user.findUnique({where:{email:parsed.data.email.toLowerCase()}});
  if(!user||!(await bcrypt.compare(parsed.data.password,user.passwordHash)))return NextResponse.json({error:"Incorrect email or password."},{status:401});
  await createSession({id:user.id,username:user.username});return NextResponse.json({user:{id:user.id,username:user.username}});
 }catch{return NextResponse.json({error:"Could not sign in."},{status:500});}
}
