import {test} from 'node:test'
import assert from 'node:assert/strict'
import {setLocale,getLocale,isFa,tr} from '../src/i18n.js'

test('i18n switches cleanly between English and Persian and translates dynamic UI strings',()=>{
  const prev=getLocale()
  try{
    setLocale('en')
    assert.equal(isFa(),false)
    assert.equal(tr('Pause'),'Pause')
    assert.equal(tr('Recovering in 3 s'),'Recovering in 3 s')

    setLocale('fa')
    assert.equal(isFa(),true)
    assert.equal(tr('Pause'),'توقف')
    assert.equal(tr('Settings'),'تنظیمات')
    assert.equal(tr('Language'),'زبان / Language')
    assert.equal(tr('Recovering in 3 s'),'بازیابی تا 3 ثانیه')
    assert.equal(tr('Impact   +2 s'),'برخورد   +2 ثانیه')
    assert.equal(tr('Front left tyre burst'),'ترکیدگی لاستیک جلو چپ')
    assert.equal(tr('2 of 6'),'رتبه 2 از 6')
    assert.equal(tr('vs Pace'),'در برابر مبنا')
  }finally{
    setLocale(prev)
  }
})
