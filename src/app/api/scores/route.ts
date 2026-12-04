import { NextResponse } from "next/server";
import { z } from "zod";
import { db } from "@/lib/db";
import { getSession } from "@/lib/session";
import { isGameSlug } from "@/lib/games";

const schema=z.object({game:z.string(),points:z.number().int().min(0).max(10000000)});
export async function POST(req:Request){
 const user=await getSession();if(!user)return NextResponse.json({error:"Sign in to save your score."},{status:401});
 const parsed=schema.safeParse(await req.json());if(!parsed.success||!isGameSlug(parsed.data.game))return NextResponse.json({error:"Invalid game or score."},{status:400});
 // This MVP validates input bounds. Production games should verify competitive scores server-side.
 const score=await db.score.create({data:{userId:user.id,game:parsed.data.game,points:parsed.data.points}});
 return NextResponse.json({score:{id:score.id,game:score.game,points:score.points}});
}
