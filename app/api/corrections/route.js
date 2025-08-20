import { NextResponse } from 'next/server';
const PDFGenerator = require('../../../lib/pdfGenerator.js');

export async function POST(request) {
  try {
    const { grade, language = 'fr', type = 'single' } = await request.json();
    
    const pdfGenerator = new PDFGenerator();
    let result;

    if (type === 'all') {
      // Générer toutes les corrections
      result = await pdfGenerator.generateAllCorrectionsPDF(language);
    } else {
      // Générer les corrections pour un niveau spécifique
      if (!grade) {
        return NextResponse.json(
          { error: 'Le niveau (grade) est requis pour ce type de génération' },
          { status: 400 }
        );
      }
      result = await pdfGenerator.generateCorrectionsPDF(grade, language);
    }

    return NextResponse.json({
      success: true,
      downloadUrl: result.url,
      filename: result.filename
    });

  } catch (error) {
    console.error('Erreur lors de la génération du PDF:', error);
    return NextResponse.json(
      { error: 'Erreur lors de la génération du PDF des corrections' },
      { status: 500 }
    );
  }
}

export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const grade = searchParams.get('grade');
    const language = searchParams.get('language') || 'fr';
    const type = searchParams.get('type') || 'single';
    
    const pdfGenerator = new PDFGenerator();
    let result;

    if (type === 'all') {
      result = await pdfGenerator.generateAllCorrectionsPDF(language);
    } else {
      if (!grade) {
        return NextResponse.json(
          { error: 'Le niveau (grade) est requis pour ce type de génération' },
          { status: 400 }
        );
      }
      result = await pdfGenerator.generateCorrectionsPDF(grade, language);
    }

    return NextResponse.json({
      success: true,
      downloadUrl: result.url,
      filename: result.filename
    });

  } catch (error) {
    console.error('Erreur lors de la génération du PDF:', error);
    return NextResponse.json(
      { error: 'Erreur lors de la génération du PDF des corrections' },
      { status: 500 }
    );
  }
}

