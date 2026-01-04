import { Component, OnInit } from '@angular/core';
import { Card } from '../../../core/models/card';
import { ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AskAceValue } from "../ask-ace-value/ask-ace-value";

@Component({
  selector: 'app-home-component',
  imports: [CommonModule, AskAceValue],
  templateUrl: './home-component.html',
  styleUrl: './home-component.css',
})
export class HomeComponent implements OnInit {
  cards = Array<Card>()
  playerCards = Array<Card>()
  playerScore = 0
  dealerCards = Array<Card>()
  dealerScore = 0
  playerCanHit = false;
  partyContinue = true;
  winner: string | undefined
  showAceValueAsk = false;
  showDialog = false;
  dialogMessage = '';
  private dialogResolver!: (value: number | undefined) => void;

  constructor(private cdr: ChangeDetectorRef) { }

  async hitCard(forPlayer: boolean) {
    if (!this.playerCanHit) return;
    var card = this.cards.pop();
    if (card) {
      this.playerCards.push(card);
      if (card.value == 'ace') {
        this.playerScore += await this.askAceValue() ?? 0

      } else {
        this.playerScore += this.getCardPoints(card.value)
      }
    }

    this.checkWinner();
    this.partyContinue = this.checkScore(this.playerScore) == 'continue'

    if (this.partyContinue) {
      setTimeout(() => {
        this.dealerHitCards();
        this.checkWinner();
        this.cdr.detectChanges();
      }, 1000);

    }

  }

  private askAceValue(): Promise<number | undefined> {
    this.dialogMessage = 'Wich value to attribute to the ace?';
    this.showDialog = true;

    return new Promise<number | undefined>((resolve) => {
      this.dialogResolver = resolve;
    });
  }

  onDialogClosed(result: number | undefined): void {
    this.showDialog = false;

    if (this.dialogResolver) {
      this.dialogResolver(result);
      this.dialogResolver = undefined!;
    }
  }

  passTurn(forPlayer: string | undefined = undefined) {
    setTimeout(() => {
      this.dealerHitCards();
      this.checkWinner();
      this.cdr.detectChanges();
    }, 1000);
  }

  checkWinner() {
    if (this.playerScore == 21) this.winner = 'player'
    if (this.dealerScore == 21) this.winner = 'dealer'
    if (this.playerScore > 21) this.winner = 'dealer'
    if (this.dealerScore > 21) this.winner = 'player'
    console.log(this.winner);

  }

  getCardPoints(cardValue: string) {
    switch (cardValue) {
      case 'two': return 2;
      case 'three': return 3;
      case 'four': return 4;
      case 'five': return 5;
      case 'six': return 6;
      case 'seven': return 7;
      case 'eigth': return 8;
      case 'nine': return 9;
      case 'ten': return 10;
      case 'spade': return 1;
      default: return 10;
    }
  }

  askPointForAce(isPlayer: boolean = false) {
    if (isPlayer) {
      this.showAceValueAsk = !this.showAceValueAsk
    }
  }

  chooseAcePoint(value: number, isPlayer: boolean = false) {
    if (isPlayer) {
      this.playerScore += value
      this.cdr.detectChanges()
    }
  }

  checkScore(score: number): 'win' | 'over' | 'continue' {
    if (score == 21) return 'win'
    if (score > 21) return 'over'
    return 'continue'
  }

  dealerHitCards() {
    this.playerCanHit = false
    var card = this.cards.pop();
    if (card) {
      this.dealerCards.push(card);
      this.dealerScore += this.getCardPoints(card.value)
    }
    this.playerCanHit = true

    this.partyContinue = this.checkScore(this.dealerScore) == 'continue'
  }

  shuffle(array: Array<Card>) {
    for (let i = array.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
  }

  ngOnInit(): void {
    this.startGame()
  }

  startGame(): void {
    this.resetGame()
    this.initializeCardsDeck()
    this.dealerHitCards()
  }

  private initializeCardsDeck(): void {
    var temp = Array<Card>()
    var values = ['two', 'three', 'four', 'five', 'six', 'seven', 'eigth', 'nine', 'ten', 'valet', 'queen', 'king', 'ace']
    var types = ['clover', 'tile', 'heart', 'spade']

    for (var i = 0; i < types.length; i++) {
      for (var j = 0; j < values.length; j++) {
        temp.push({
          type: types[i],
          value: values[j]
        })
      }
    }

    this.cards = this.shuffle(temp)
  }

  private resetGame(): void {
    this.dealerCards = []
    this.playerCards = []
    this.playerScore = 0
    this.dealerScore = 0
    this.winner = undefined
  }

}
