import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  try {
    const { email } = await req.json();

    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer re_Z6FXh1DJ_ABXSRASScRNsAZfPPo9vkybr`, // Your Key
      },
      body: JSON.stringify({
        from: 'onboarding@resend.dev', // DO NOT CHANGE THIS
        to: 'rameezraza20@gmail.com',  // DO NOT CHANGE THIS
        subject: 'Testing Sauda Connection',
        html: `<p>A new user signed up: ${email}</p>`,
      }),
    });

    const data = await res.json();

    if (res.ok) {
      return NextResponse.json({ success: true });
    } else {
      // This will print the EXACT error from Resend in your terminal
      console.error("RESEND SAYS:", data);
      return NextResponse.json({ error: data.message }, { status: 400 });
    }
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}