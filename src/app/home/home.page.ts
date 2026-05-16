import { Component } from '@angular/core';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  standalone: false
})
export class HomePage {
  // Properti Game
  baseColor: string = '';
  differentColor: string = '';
  targetIndex: number = 0;
  
  // Properti Skor & Progress
  score: number = 0;
  currentQuestion: number = 0;
  totalQuestions: number = 10; // Anda bisa ubah jumlah soal di sini
  finalGrade: number = 0;
  
  // State UI
  gameStarted: boolean = false;
  testFinished: boolean = false;
  selectedLevelName: string = '';
  levelCategory: string = '';
  
  // State Animasi
  isCorrect: boolean = false;
  isWrong: boolean = false;

  boxes: any[] = new Array(9);
  currentDifficultyLimit: number = 60;

  startGame(mode: string) {
    this.selectedLevelName = mode.toUpperCase();
    if (mode === 'easy') this.currentDifficultyLimit = 50;
    else if (mode === 'medium') this.currentDifficultyLimit = 25;
    else if (mode === 'hard') this.currentDifficultyLimit = 12;

    this.gameStarted = true;
    this.testFinished = false;
    this.score = 0;
    this.currentQuestion = 1;
    this.generateLevel();
  }

  generateLevel() {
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
    // Cek Benar atau Salah
    if (index === this.targetIndex) {
      this.score++;
      this.triggerAnimation('correct');
    } else {
      this.triggerAnimation('wrong');
    }

    // Tunggu animasi sebentar sebelum lanjut atau selesai
    setTimeout(() => {
      if (this.currentQuestion < this.totalQuestions) {
        this.currentQuestion++;
        this.generateLevel();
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
    
    // Hitung Nilai Akhir (Skala 0-100)
    this.finalGrade = Math.round((this.score / this.totalQuestions) * 100);
    
    // Tentukan Kategori Berdasarkan Nilai
    if (this.finalGrade === 100) this.levelCategory = 'Sempurna (Normal)';
    else if (this.finalGrade >= 70) this.levelCategory = 'Baik (Normal)';
    else if (this.finalGrade >= 40) this.levelCategory = 'Cukup (Perlu Konsultasi)';
    else this.levelCategory = 'Rendah (Indikasi Buta Warna)';
  }

  resetToMenu() {
    this.testFinished = false;
    this.gameStarted = false;
  }
}