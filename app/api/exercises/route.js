import { NextResponse } from 'next/server';

const API_BASE_URL = process.env.API_BASE_URL || 'http://localhost:5000/api';

export async function POST(request) {
  try {
    const exerciseData = await request.json();
    
    // Préparer les données pour le backend MySQL
    const adaptedData = {
      title: exerciseData.title,
      description: exerciseData.description,
      grade: exerciseData.grade,
      subject: exerciseData.subject || 'Mathématiques',
      questions: exerciseData.questions
    };

    // Appel au backend MySQL
    const response = await fetch(`${API_BASE_URL}/exercises`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': request.headers.get('Authorization') || '',
      },
      body: JSON.stringify(adaptedData),
    });

    const data = await response.json();

    if (!response.ok) {
      return NextResponse.json(
        { error: data.message || 'Erreur lors de la création de l\'exercice' },
        { status: response.status }
      );
    }

    return NextResponse.json({
      success: true,
      exercise: data
    });

  } catch (error) {
    console.error('Erreur lors de la création de l\'exercice:', error);
    return NextResponse.json(
      { error: 'Erreur serveur' },
      { status: 500 }
    );
  }
}

export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const grade = searchParams.get('grade');
    const subject = searchParams.get('subject');
    
    const query = new URLSearchParams();
    if (grade) query.append('grade', grade);
    if (subject) query.append('subject', subject);
    
    const queryString = query.toString();
    const endpoint = queryString ? `/exercises?${queryString}` : '/exercises';

    // Appel au backend MySQL
    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
      method: 'GET',
      headers: {
        'Authorization': request.headers.get('Authorization') || '',
      },
    });

    const data = await response.json();

    if (!response.ok) {
      return NextResponse.json(
        { error: data.message || 'Erreur lors de la récupération des exercices' },
        { status: response.status }
      );
    }

    return NextResponse.json({
      success: true,
      exercises: data
    });

  } catch (error) {
    console.error('Erreur lors de la récupération des exercices:', error);
    return NextResponse.json(
      { error: 'Erreur serveur' },
      { status: 500 }
    );
  }
}

