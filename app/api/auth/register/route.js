import { NextResponse } from 'next/server';

const API_BASE_URL = process.env.API_BASE_URL || 'http://localhost:5000/api';

export async function POST(request) {
  try {
    const data = await request.json();
    const { role, email, password, firstName, lastName, language = 'fr', ...additionalData } = data;
    
    // Préparer les données pour le backend MySQL
    const userData = {
      role,
      email,
      password,
      first_name: firstName,
      last_name: lastName,
      language,
      grade: additionalData.grade,
      subject: additionalData.subject,
      phone: additionalData.phone,
      teacher_id: additionalData.teacherId,
      class_name: additionalData.className
    };

    // Appel au backend MySQL
    const response = await fetch(`${API_BASE_URL}/auth/register`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(userData),
    });

    const responseData = await response.json();

    if (!response.ok) {
      return NextResponse.json(
        { error: responseData.message || 'Erreur lors de l\'inscription' },
        { status: response.status }
      );
    }

    return NextResponse.json({
      success: true,
      user: responseData,
      token: responseData.token
    });

  } catch (error) {
    console.error('Erreur lors de l\'inscription:', error);
    return NextResponse.json(
      { error: 'Erreur serveur lors de l\'inscription' },
      { status: 500 }
    );
  }
}

