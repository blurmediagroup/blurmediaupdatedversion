import { NextResponse } from 'next/server';

// Hardcoded admin credentials (complex password)
const ADMIN_CREDENTIALS = {
  username: 'admin@blurmedia',
  password: 'BlurMedia2026!@#$SecurePass'
};

export async function POST(request) {
  try {
    const { username, password } = await request.json();

    // Verify credentials
    if (username === ADMIN_CREDENTIALS.username && password === ADMIN_CREDENTIALS.password) {
      return NextResponse.json({
        success: true,
        message: 'Login successful',
        token: 'admin-authenticated' // Simple token for this implementation
      });
    }

    return NextResponse.json(
      { error: 'Invalid credentials' },
      { status: 401 }
    );
  } catch (error) {
    console.error('Login error:', error);
    return NextResponse.json(
      { error: 'Login failed' },
      { status: 500 }
    );
  }
}
