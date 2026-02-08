import { Pipe, PipeTransform } from '@angular/core';
import { Cards } from '../components/interfaces/cards';
import { NgIfContext } from '@angular/common';

@Pipe({
  name: 'cardfilter'
})
export class CardfilterPipe implements PipeTransform {

  transform(cards: Cards[] |undefined, selectType: string):Cards[] {
    if (!cards) return [];
    if (!selectType)return cards ;
    const filter=selectType.toLowerCase()

return cards.filter(card => card.name.toLowerCase().includes(filter) ||card.type.toLowerCase().includes(filter))    
  }

}
