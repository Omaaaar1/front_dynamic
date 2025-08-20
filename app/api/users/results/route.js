import { NextResponse } from 'next/server';

const API_BASE_URL = process.env.API_BASE_URL || 'http://localhost:5000/api';

export async function POST(request) {
  try {
    const { studentId, gameType, score, maxScore, sessionId, exerciseId, metaData } = await request.json();
    
    // Préparer les données pour le backend MySQL
    const resultData = {
      student_id: studentId,
      game_type: gameType,
      score,
      max_score: maxScore,
      session_id: sessionId,
      exercise_id: exerciseId,
      meta_data: metaData
    };

    // Appel au backend MySQL
    const response = await fetch(`${API_BASE_URL}/results`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': request.headers.get('Authorization') || '',
      },
      body: JSON.stringify(resultData),
    });

    const data = await response.json();

    if (!response.ok) {
      return NextResponse.json(
        { error: data.message || 'Erreur lors de l\'ajout du résultat' },
        { status: response.status }
      );
    }

    return NextResponse.json({
      success: true,
      result: data.result
    });

  } catch (error) {
    console.error('Erreur lors de l\'ajout du résultat:', error);
    return NextResponse.json(
      { error: 'Erreur serveur' },
      { status: 500 }
    );
  }
}

export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const studentId = searchParams.get('studentId');
    
    const query = studentId ? `?student_id=${studentId}` : '';
    
    // Appel au backend MySQL
    const response = await fetch(`${API_BASE_URL}/results${query}`, {
      method: 'GET',
      headers: {
        'Authorization': request.headers.get('Authorization') || '',
      },
    });

    const data = await response.json();

    if (!response.ok) {
      return NextResponse.json(
        { error: data.message || 'Erreur lors de la récupération des résultats' },
        { status: response.status }
      );
    }

    return NextResponse.json({
      success: true,
      results: data
    });

  } catch (error) {
    console.error('Erreur lors de la récupération des résultats:', error);
    return NextResponse.json(
      { error: 'Erreur serveur' },
      { status: 500 }
    );
  }
}

