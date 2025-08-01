import pinata from "@/lib/pinataClient";
import { NextRequest, NextResponse } from "next/server";



export async function POST(request:NextRequest){

    try {

    // console.log("req we are gettig is",request.formData());

    const data = await request.formData();
    const file: File | null = data.get("file") as unknown as File;

    console.log(file)
    
    const { cid } = await pinata.upload.private.file(file)
    console.log(cid)
    const url = await pinata.gateways.private.createAccessLink({
			cid: cid,
			expires: 3600,
		});
    return NextResponse.json({url,cid}, { status: 200 });
    // return NextResponse.json({ status: 200 });

  } catch (e) {
    console.log(e);
    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 }
    );
  }

}