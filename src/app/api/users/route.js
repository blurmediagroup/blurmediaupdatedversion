import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

const DATA_DIR = path.join(process.cwd(), 'data');
const USERS_FILE = path.join(DATA_DIR, 'users.json');

// Ensure data directory and file exist
function ensureDataFile() {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  if (!fs.existsSync(USERS_FILE)) {
    fs.writeFileSync(USERS_FILE, JSON.stringify([], null, 2));
  }
}

// Read users from file
function readUsers() {
  ensureDataFile();
  const data = fs.readFileSync(USERS_FILE, 'utf-8');
  return JSON.parse(data);
}

// Write users to file
function writeUsers(users) {
  ensureDataFile();
  fs.writeFileSync(USERS_FILE, JSON.stringify(users, null, 2));
}

// GET - Fetch all users (protected - requires auth header)
export async function GET(request) {
  try {
    // Simple authentication check
    const authHeader = request.headers.get('authorization');
    if (authHeader !== 'Bearer admin-authenticated') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const users = readUsers();
    return NextResponse.json(users);
  } catch (error) {
    console.error('Error reading users:', error);
    return NextResponse.json({ error: 'Failed to read users' }, { status: 500 });
  }
}

// POST - Create new user submission
export async function POST(request) {
  try {
    const userData = await request.json();
    
    // Add metadata
    const newUser = {
      ...userData,
      id: Date.now(),
      timestamp: new Date().toISOString()
    };

    // Read existing users
    const users = readUsers();
    
    // Add new user
    users.push(newUser);
    
    // Save to file
    writeUsers(users);

    return NextResponse.json({ 
      success: true, 
      message: 'User data saved successfully',
      data: newUser 
    }, { status: 201 });
  } catch (error) {
    console.error('Error saving user:', error);
    return NextResponse.json({ error: 'Failed to save user data' }, { status: 500 });
  }
}

// DELETE - Remove a user by ID (protected)
export async function DELETE(request) {
  try {
    // Simple authentication check
    const authHeader = request.headers.get('authorization');
    if (authHeader !== 'Bearer admin-authenticated') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { searchParams } = new URL(request.url);
    const userId = parseInt(searchParams.get('id'));

    if (!userId) {
      return NextResponse.json({ error: 'User ID required' }, { status: 400 });
    }

    const users = readUsers();
    const filteredUsers = users.filter(user => user.id !== userId);
    
    if (users.length === filteredUsers.length) {
      return NextResponse.json({ error: 'User not found' }, { status: 404 });
    }

    writeUsers(filteredUsers);

    return NextResponse.json({ 
      success: true, 
      message: 'User deleted successfully' 
    });
  } catch (error) {
    console.error('Error deleting user:', error);
    return NextResponse.json({ error: 'Failed to delete user' }, { status: 500 });
  }
}
