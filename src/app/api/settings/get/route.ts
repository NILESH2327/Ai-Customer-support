import { NextResponse ,NextRequest } from "next/server";
import connectToDB from '@/lib/db';
import Settings from '@/model/settings.model';

export async function POST(req:NextRequest){
   try{
    const {ownerId} = await req.json();
    if(!ownerId){
        return NextResponse.json({ message: 'ownerId is required' }, { status: 400 });

      }
      await connectToDB()
      const setting = await Settings.findOne({ ownerId });
      
      return NextResponse.json(setting)
   }catch(error){

    return NextResponse.json({ message: `Error saving settings ${error}`}, { status: 500 });

   }


}