import { NextRequest, NextResponse } from 'next/server';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { type, data } = body ?? {};

    if (!type || !data || typeof data !== 'object') {
      return NextResponse.json(
        { ok: false, error: 'Invalid request payload.' },
        { status: 400 }
      );
    }

    // Validate required fields per form type
    if (type === 'wholesale' && !data.email) {
      return NextResponse.json({ ok: false, error: 'Email is required.' }, { status: 400 });
    }
    if (type === 'contact' && (!data.name || !data.email || !data.message)) {
      return NextResponse.json(
        { ok: false, error: 'Name, email, and message are required.' },
        { status: 400 }
      );
    }
    if (type === 'order' && !data.orderId) {
      return NextResponse.json({ ok: false, error: 'Order ID is required.' }, { status: 400 });
    }

    // Server-side dispatch acknowledgement (ready to plug in Resend/Nodemailer with process.env.SMTP_EMAIL)
    return NextResponse.json({
      ok: true,
      receivedAt: new Date().toISOString(),
      type,
      recipient: process.env.SMTP_EMAIL || 'info@alluviretat.uk',
    });
  } catch {
    return NextResponse.json(
      { ok: false, error: 'Failed to process submission.' },
      { status: 500 }
    );
  }
}
