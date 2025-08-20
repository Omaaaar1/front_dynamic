const PDFDocument = require('pdfkit');
const fs = require('fs');
const path = require('path');

class PDFGenerator {
  constructor() {
    this.corrections = {
      "1": {
        unit1: {
          fr: {
            title: "Unité 1 - Les nombres de 0 à 10",
            exercises: [
              {
                question: "Combien ? 🍎🍎🍎",
                answer: "3",
                explanation: "Il y a 3 pommes. On compte : 1, 2, 3."
              },
              {
                question: "Quel est le plus grand ? 5 ou 8",
                answer: "8",
                explanation: "8 est plus grand que 5. Sur la ligne des nombres, 8 vient après 5."
              },
              {
                question: "Combien ? 🦋",
                answer: "1",
                explanation: "Il y a 1 papillon. C'est le nombre 1."
              },
              {
                question: "Le plus petit nombre ?",
                answer: "0",
                explanation: "0 est le plus petit nombre. Il signifie 'rien' ou 'aucun'."
              },
              {
                question: "Combien ? 🐝🐝🐝🐝🐝",
                answer: "5",
                explanation: "Il y a 5 abeilles. On compte : 1, 2, 3, 4, 5."
              }
            ]
          },
          ar: {
            title: "الوحدة 1 - الأرقام من 0 إلى 10",
            exercises: [
              {
                question: "كم؟ 🍎🍎🍎",
                answer: "3",
                explanation: "هناك 3 تفاحات. نعد: 1، 2، 3."
              },
              {
                question: "أيهما أكبر؟ 5 أم 8",
                answer: "8",
                explanation: "8 أكبر من 5. على خط الأرقام، 8 يأتي بعد 5."
              },
              {
                question: "كم؟ 🦋",
                answer: "1",
                explanation: "هناك فراشة واحدة. هذا هو الرقم 1."
              },
              {
                question: "أصغر رقم؟",
                answer: "0",
                explanation: "0 هو أصغر رقم. يعني 'لا شيء' أو 'لا يوجد'."
              },
              {
                question: "كم؟ 🐝🐝🐝🐝🐝",
                answer: "5",
                explanation: "هناك 5 نحلات. نعد: 1، 2، 3، 4، 5."
              }
            ]
          }
        },
        unit2: {
          fr: {
            title: "Unité 2 - Addition et soustraction simple",
            exercises: [
              {
                question: "2 + 1 = ?",
                answer: "3",
                explanation: "2 + 1 = 3. On ajoute 1 à 2 pour obtenir 3."
              },
              {
                question: "5 - 2 = ?",
                answer: "3",
                explanation: "5 - 2 = 3. On enlève 2 de 5 pour obtenir 3."
              },
              {
                question: "1 + 1 = ?",
                answer: "2",
                explanation: "1 + 1 = 2. Un plus un égale deux."
              },
              {
                question: "4 - 1 = ?",
                answer: "3",
                explanation: "4 - 1 = 3. On enlève 1 de 4 pour obtenir 3."
              },
              {
                question: "3 + 2 = ?",
                answer: "5",
                explanation: "3 + 2 = 5. On ajoute 2 à 3 pour obtenir 5."
              }
            ]
          },
          ar: {
            title: "الوحدة 2 - الجمع والطرح البسيط",
            exercises: [
              {
                question: "2 + 1 = ؟",
                answer: "3",
                explanation: "2 + 1 = 3. نضيف 1 إلى 2 للحصول على 3."
              },
              {
                question: "5 - 2 = ؟",
                answer: "3",
                explanation: "5 - 2 = 3. نطرح 2 من 5 للحصول على 3."
              },
              {
                question: "1 + 1 = ؟",
                answer: "2",
                explanation: "1 + 1 = 2. واحد زائد واحد يساوي اثنين."
              },
              {
                question: "4 - 1 = ؟",
                answer: "3",
                explanation: "4 - 1 = 3. نطرح 1 من 4 للحصول على 3."
              },
              {
                question: "3 + 2 = ؟",
                answer: "5",
                explanation: "3 + 2 = 5. نضيف 2 إلى 3 للحصول على 5."
              }
            ]
          }
        },
        unit3: {
          fr: {
            title: "Unité 3 - Les formes géométriques",
            exercises: [
              {
                question: "Combien de côtés a un triangle ?",
                answer: "3",
                explanation: "Un triangle a 3 côtés. Tri- signifie trois."
              },
              {
                question: "Quelle forme est ronde ?",
                answer: "Cercle",
                explanation: "Le cercle est la forme ronde. Il n'a pas de côtés droits."
              },
              {
                question: "Combien de côtés a un carré ?",
                answer: "4",
                explanation: "Un carré a 4 côtés égaux et 4 angles droits."
              },
              {
                question: "Quelle forme a 4 côtés égaux ?",
                answer: "Carré",
                explanation: "Le carré a 4 côtés de même longueur."
              }
            ]
          },
          ar: {
            title: "الوحدة 3 - الأشكال الهندسية",
            exercises: [
              {
                question: "كم ضلع للمثلث؟",
                answer: "3",
                explanation: "المثلث له 3 أضلاع. مثلث يعني ثلاثة أضلاع."
              },
              {
                question: "أي شكل دائري؟",
                answer: "دائرة",
                explanation: "الدائرة هي الشكل الدائري. ليس لها أضلاع مستقيمة."
              },
              {
                question: "كم ضلع للمربع؟",
                answer: "4",
                explanation: "المربع له 4 أضلاع متساوية و4 زوايا قائمة."
              },
              {
                question: "أي شكل له 4 أضلاع متساوية؟",
                answer: "مربع",
                explanation: "المربع له 4 أضلاع بنفس الطول."
              }
            ]
          }
        }
      },
      "2": {
        unit1: {
          fr: {
            title: "Unité 1 - Les nombres jusqu'à 100",
            exercises: [
              {
                question: "Quel est le plus grand ? 45 ou 54",
                answer: "54",
                explanation: "54 est plus grand que 45. On compare d'abord les dizaines : 5 > 4."
              },
              {
                question: "25 + 30 = ?",
                answer: "55",
                explanation: "25 + 30 = 55. On peut décomposer : 20 + 30 = 50, puis 5 + 0 = 5, donc 50 + 5 = 55."
              },
              {
                question: "Combien de dizaines dans 80 ?",
                answer: "8",
                explanation: "80 = 8 dizaines + 0 unités. Il y a 8 groupes de 10."
              },
              {
                question: "67 - 25 = ?",
                answer: "42",
                explanation: "67 - 25 = 42. On peut calculer : 67 - 20 = 47, puis 47 - 5 = 42."
              }
            ]
          },
          ar: {
            title: "الوحدة 1 - الأرقام حتى 100",
            exercises: [
              {
                question: "أيهما أكبر؟ 45 أم 54",
                answer: "54",
                explanation: "54 أكبر من 45. نقارن أولاً العشرات: 5 > 4."
              },
              {
                question: "25 + 30 = ؟",
                answer: "55",
                explanation: "25 + 30 = 55. يمكننا التفكيك: 20 + 30 = 50، ثم 5 + 0 = 5، إذن 50 + 5 = 55."
              },
              {
                question: "كم عشرة في 80؟",
                answer: "8",
                explanation: "80 = 8 عشرات + 0 آحاد. هناك 8 مجموعات من 10."
              },
              {
                question: "67 - 25 = ؟",
                answer: "42",
                explanation: "67 - 25 = 42. يمكننا الحساب: 67 - 20 = 47، ثم 47 - 5 = 42."
              }
            ]
          }
        }
      }
    };
  }

  generateCorrectionsPDF(grade, language = 'fr') {
    return new Promise((resolve, reject) => {
      try {
        const doc = new PDFDocument();
        const filename = `corrections_${grade}_${language}_${Date.now()}.pdf`;
        const filepath = path.join(process.cwd(), 'public', filename);

        // Créer le répertoire public s'il n'existe pas
        const publicDir = path.join(process.cwd(), 'public');
        if (!fs.existsSync(publicDir)) {
          fs.mkdirSync(publicDir, { recursive: true });
        }

        const stream = fs.createWriteStream(filepath);
        doc.pipe(stream);

        // Configuration des polices et couleurs
        const titleColor = '#2563eb';
        const headerColor = '#1e40af';
        const textColor = '#374151';

        // Page de titre
        doc.fontSize(24)
           .fillColor(titleColor)
           .text(language === 'fr' ? 
             `Corrections - Programme Scolaire ${grade}ème Primaire` :
             `التصحيحات - المنهج المدرسي الصف ${grade} الابتدائي`, 
             50, 50, { align: 'center' });

        doc.fontSize(14)
           .fillColor(textColor)
           .text(language === 'fr' ? 
             'Corrections complètes des exercices et quiz' :
             'التصحيحات الكاملة للتمارين والاختبارات', 
             50, 100, { align: 'center' });

        doc.text(language === 'fr' ? 
          `Généré le : ${new Date().toLocaleDateString('fr-FR')}` :
          `تم إنشاؤه في: ${new Date().toLocaleDateString('ar-SA')}`, 
          50, 120, { align: 'center' });

        let yPosition = 180;

        // Générer les corrections pour chaque unité
        const gradeData = this.corrections[grade];
        if (gradeData) {
          Object.keys(gradeData).forEach((unitKey) => {
            const unit = gradeData[unitKey][language];
            if (unit) {
              // Nouvelle page pour chaque unité
              if (yPosition > 200) {
                doc.addPage();
                yPosition = 50;
              }

              // Titre de l'unité
              doc.fontSize(18)
                 .fillColor(headerColor)
                 .text(unit.title, 50, yPosition);
              yPosition += 40;

              // Exercices
              unit.exercises.forEach((exercise, index) => {
                // Vérifier si on a besoin d'une nouvelle page
                if (yPosition > 700) {
                  doc.addPage();
                  yPosition = 50;
                }

                // Question
                doc.fontSize(12)
                   .fillColor(textColor)
                   .text(`${index + 1}. ${exercise.question}`, 50, yPosition);
                yPosition += 20;

                // Réponse
                doc.fontSize(11)
                   .fillColor('#059669')
                   .text(language === 'fr' ? `Réponse : ${exercise.answer}` : `الإجابة: ${exercise.answer}`, 70, yPosition);
                yPosition += 15;

                // Explication
                doc.fontSize(10)
                   .fillColor(textColor)
                   .text(language === 'fr' ? `Explication : ${exercise.explanation}` : `الشرح: ${exercise.explanation}`, 70, yPosition, {
                     width: 450,
                     align: language === 'ar' ? 'right' : 'left'
                   });
                yPosition += 35;
              });

              yPosition += 20;
            }
          });
        }

        // Pied de page
        const pageCount = doc.bufferedPageRange().count;
        for (let i = 0; i < pageCount; i++) {
          doc.switchToPage(i);
          doc.fontSize(8)
             .fillColor('#6b7280')
             .text(language === 'fr' ? 
               `Einsteineur - Plateforme d'apprentissage mathématique | Page ${i + 1}/${pageCount}` :
               `أينشتاينر - منصة تعلم الرياضيات | صفحة ${i + 1}/${pageCount}`, 
               50, doc.page.height - 30, { align: 'center' });
        }

        doc.end();

        stream.on('finish', () => {
          resolve({
            filename,
            filepath,
            url: `/${filename}`
          });
        });

        stream.on('error', (error) => {
          reject(error);
        });

      } catch (error) {
        reject(error);
      }
    });
  }

  // Générer un PDF avec toutes les corrections pour tous les niveaux
  generateAllCorrectionsPDF(language = 'fr') {
    return new Promise((resolve, reject) => {
      try {
        const doc = new PDFDocument();
        const filename = `corrections_completes_${language}_${Date.now()}.pdf`;
        const filepath = path.join(process.cwd(), 'public', filename);

        // Créer le répertoire public s'il n'existe pas
        const publicDir = path.join(process.cwd(), 'public');
        if (!fs.existsSync(publicDir)) {
          fs.mkdirSync(publicDir, { recursive: true });
        }

        const stream = fs.createWriteStream(filepath);
        doc.pipe(stream);

        // Page de titre
        doc.fontSize(24)
           .fillColor('#2563eb')
           .text(language === 'fr' ? 
             'Corrections Complètes - Programme Scolaire' :
             'التصحيحات الكاملة - المنهج المدرسي', 
             50, 50, { align: 'center' });

        doc.fontSize(14)
           .fillColor('#374151')
           .text(language === 'fr' ? 
             'Toutes les corrections des exercices et quiz par niveau' :
             'جميع تصحيحات التمارين والاختبارات حسب المستوى', 
             50, 100, { align: 'center' });

        let yPosition = 180;

        // Générer pour chaque niveau
        Object.keys(this.corrections).forEach((grade) => {
          doc.addPage();
          yPosition = 50;

          // Titre du niveau
          doc.fontSize(20)
             .fillColor('#1e40af')
             .text(language === 'fr' ? 
               `${grade}ème Primaire` :
               `الصف ${grade} الابتدائي`, 
               50, yPosition, { align: 'center' });
          yPosition += 50;

          const gradeData = this.corrections[grade];
          Object.keys(gradeData).forEach((unitKey) => {
            const unit = gradeData[unitKey][language];
            if (unit) {
              // Titre de l'unité
              doc.fontSize(16)
                 .fillColor('#1e40af')
                 .text(unit.title, 50, yPosition);
              yPosition += 30;

              // Exercices
              unit.exercises.forEach((exercise, index) => {
                if (yPosition > 700) {
                  doc.addPage();
                  yPosition = 50;
                }

                doc.fontSize(11)
                   .fillColor('#374151')
                   .text(`${index + 1}. ${exercise.question}`, 50, yPosition);
                yPosition += 18;

                doc.fontSize(10)
                   .fillColor('#059669')
                   .text(language === 'fr' ? `Réponse : ${exercise.answer}` : `الإجابة: ${exercise.answer}`, 70, yPosition);
                yPosition += 15;

                doc.fontSize(9)
                   .fillColor('#374151')
                   .text(language === 'fr' ? `Explication : ${exercise.explanation}` : `الشرح: ${exercise.explanation}`, 70, yPosition, {
                     width: 450,
                     align: language === 'ar' ? 'right' : 'left'
                   });
                yPosition += 25;
              });

              yPosition += 20;
            }
          });
        });

        doc.end();

        stream.on('finish', () => {
          resolve({
            filename,
            filepath,
            url: `/${filename}`
          });
        });

        stream.on('error', (error) => {
          reject(error);
        });

      } catch (error) {
        reject(error);
      }
    });
  }
}

module.exports = PDFGenerator;

