import { NextResponse } from 'next/server';

const API_BASE_URL = process.env.API_BASE_URL || 'http://localhost:5000/api';

export async function POST(request) {
  try {
    const { email, password, role } = await request.json();

    // Appel au backend MySQL
    const response = await fetch(`${API_BASE_URL}/auth/login`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ email, password }),
    });

    const data = await response.json();

    if (!response.ok) {
      return NextResponse.json(
        { error: data.message || 'Erreur de connexion' },
        { status: response.status }
      );
    }

    // Vérifier le rôle si spécifié
    if (role && data.role !== role) {
      return NextResponse.json(
        { error: 'Rôle incorrect' },
        { status: 401 }
      );
    }

    return NextResponse.json({
      success: true,
      user: data,
      token: data.token
    });

  } catch (error) {
    console.error('Erreur lors de la connexion:', error);
    return NextResponse.json(
      { error: 'Erreur serveur' },
      { status: 500 }
    );
  }
}

