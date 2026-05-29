import { Component, OnInit } from '@angular/core'; 

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  standalone: false
})
export class HomePage implements OnInit { 
  // Properti Logika Warna
  baseColor: string = '';
  differentColor: string = '';
  targetIndex: number = 0;
  
  // Properti Skor & Progress
  score: number = 0;
  currentQuestion: number = 0;
  totalQuestions: number = 10; 
  finalGrade: number = 0;
  
  // State Navigasi UI
  gameStarted: boolean = false;
  testFinished: boolean = false;
  selectedLevelName: string = '';
  levelCategory: string = '';
  
  // State Efek Animasi & Pengaman Klik
  isCorrect: boolean = false;
  isWrong: boolean = false;
  isProcessing: boolean = false; // Pengaman anti-crash jika robot Google melakukan klik super cepat

  currentDifficultyLimit: number = 60;

  constructor() {}

  ngOnInit() {
    console.log('Lifecycle Angular: HomePage berhasil diinisialisasi.');
    this.prepareInitialState();
  }

  ionViewWillEnter() {
    console.log('Lifecycle Ionic: Halaman utama aktif kembali. Mereset state game.');
    this.prepareInitialState();
  }

  prepareInitialState() {
    this.gameStarted = false;
    this.testFinished = false;
    this.isProcessing = false;
    this.score = 0;
    this.currentQuestion = 0;
    this.finalGrade = 0;
    this.selectedLevelName = '';
    this.levelCategory = '';
  }

  startGame(mode: string) {
    this.selectedLevelName = mode.toUpperCase();
    if (mode === 'easy') this.currentDifficultyLimit = 50;
    else if (mode === 'medium') this.currentDifficultyLimit = 25;
    else if (mode === 'hard') this.currentDifficultyLimit = 12;

    this.gameStarted = true;
    this.testFinished = false;
    this.isProcessing = false;
    this.score = 0;
    this.currentQuestion = 1;
    this.generateLevel();
  }

  generateLevel() {
    // Generate nilai dasar RGB (Maksimal 200 agar penambahan variabel kesulitan tidak melampaui batas 255)
    const r = Math.floor(Math.random() * 200);
    const g = Math.floor(Math.random() * 200);
    const b = Math.floor(Math.random() * 200);
    
    const variance = Math.floor(Math.random() * 5); 
    const difficulty = this.currentDifficultyLimit + variance;
    
    this.baseColor = `rgb(${r}, ${g}, ${b})`;
    this.differentColor = `rgb(${r + difficulty}, ${g + difficulty}, ${b + difficulty})`;
    this.targetIndex = Math.floor(Math.random() * 9);
  }

  checkAnswer(index: number) {
    // Jika transisi transisi soal sedang berjalan, abaikan input klik berikutnya
    if (this.isProcessing) return;

    this.isProcessing = true; // Kunci input

    if (index === this.targetIndex) {
      this.score++;
      this.triggerAnimation('correct');
    } else {
      this.triggerAnimation('wrong');
    }

    // Delay transisi soal demi memberikan ruang visual animasi
    setTimeout(() => {
      if (this.currentQuestion < this.totalQuestions) {
        this.currentQuestion++;
        this.generateLevel();
        this.isProcessing = false; // Buka kembali kunci setelah soal baru ter-render
      } else {
        this.finishTest();
      }
    }, 500);
  }

  triggerAnimation(type: 'correct' | 'wrong') {
    if (type === 'correct') {
      this.isCorrect = true;
      setTimeout(() => this.isCorrect = false, 400);
    } else {
      this.isWrong = true;
      setTimeout(() => this.isWrong = false, 400);
    }
  }

  finishTest() {
    this.gameStarted = false;
    this.testFinished = true;
    this.isProcessing = false;
    
    // Hitung Nilai Akhir (Skala 0-100)
    this.finalGrade = Math.round((this.score / this.totalQuestions) * 100);
    
    // Kategori Hasil Skrining Kasual
    if (this.finalGrade === 100) this.levelCategory = 'Sempurna (Normal)';
    else if (this.finalGrade >= 70) this.levelCategory = 'Baik (Normal)';
    else if (this.finalGrade >= 40) this.levelCategory = 'Cukup (Perlu Konsultasi)';
    else this.levelCategory = 'Rendah (Indikasi Buta Warna)';
  }

  resetToMenu() {
    this.prepareInitialState();
  }
}