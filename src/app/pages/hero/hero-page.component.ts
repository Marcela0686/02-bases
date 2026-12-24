import { UpperCasePipe } from '@angular/common';
import { Component, computed, signal } from '@angular/core';

@Component({
  templateUrl: './hero-page.component.html',
  //styleUrls: ['./hero-page.component.css']
  imports: [UpperCasePipe],
})
export class HeroPageComponent {
  name = signal('Ironman');
  age = signal(45);

//Señales Computadas: Son señales que dependen de otras señales y se actualizan automáticamente cuando las señales de las que dependen cambian. Se utilizan para derivar valores basados en otras señales.
  heroDescription = computed(() => {
    const description = `${this.name()} - ${this.age()}`;
    return description;
  });

  getHeroDescription() {
    return this.heroDescription();
  }

  capitalizeName = computed(() => this.name().toUpperCase());

  changeHero() {
    this.name.set('Spiderman');
    this.age.set(30);
  }

  changeAge() {
    this.age.set(60);
  }

  resetForm() {
    this.name.set('Ironman');
    this.age.set(45);
  }
}

