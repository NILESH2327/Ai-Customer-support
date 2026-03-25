import { NextResponse, NextRequest } from "next/server";
import connectToDB from '@/lib/db';
import Settings from '@/model/settings.model';

// ✅ SAVE SETTINGS
export async function POST(req: NextRequest) {
  try {
    const { ownerId, buisnessName, supportEmail, knowledge } = await req.json();

    if (!ownerId) {
      return NextResponse.json(
        { message: 'ownerId is required' },
        { status: 400 }
      );
    }

    await connectToDB();

    const settings = await Settings.findOneAndUpdate(
      { ownerId },
      { ownerId, buisnessName, supportEmail, knowledge },
      { new: true, upsert: true }
    );

    return NextResponse.json(
      { message: 'Settings saved successfully', settings },
      { status: 200 }
    );

  } catch (error) {
    return NextResponse.json(
      { message: `Error saving settings ${error}` },
      { status: 500 }
    );
  }
}

// ✅ GET SETTINGS
// export async function GET(req: NextRequest) {
//   try {
//     const ownerId = req.nextUrl.searchParams.get("ownerId");

//     if (!ownerId) {
//       return NextResponse.json(
//         { message: 'ownerId is required' },
//         { status: 400 }
//       );
//     }

//     await connectToDB();

//     const setting = await Settings.findOne({ ownerId });

//     return NextResponse.json(setting);

//   } catch (error) {
//     return NextResponse.json(
//       { message: `Error fetching settings ${error}` },
//       { status: 500 }
//     );
//   }
// }