import { describe, expect, test } from 'bun:test'
import { BARCELONA, RACES, upcomingRaces } from '../src/consts'
import { clock, predict, readTime } from '../src/lib/marathon'
import { getNextRun } from '../src/lib/next-run'

describe('Ritmo de maratón', () => {
  test.each([
    ['5K', 1500, '5:41', '3:59:47'],
    ['10K', 3000, '5:27', '3:50:01'],
    ['21K', 6600, '5:26', '3:49:21'],
  ])('%s a ritmo constante', (distance, time, pace, finish) => {
    const result = predict(distance, time)
    expect(result.pace).toBe(pace)
    expect(result.finish).toBe(finish)
    expect(result.splits.at(-1)).toBe(finish)
  })

  test('el margen se reparte sin redondear el ritmo intermedio', () => {
    const result = predict('10K', 3000, 10)
    expect(result.splits[4]).toBe('2:00:00')
    expect(result.finish).toBe('4:00:01')
    expect(result.finishSeconds).toBe(14401)
  })

  test('valida campos y acarrea segundos al redondear', () => {
    expect(readTime('1', '03', '9')).toBe(3789)
    expect(readTime('00', '00', '00')).toBeNull()
    for (const invalid of ['', '-1', 'ab', '60', '123']) {
      expect(readTime('1', invalid, '0')).toBeNull()
      expect(readTime('1', '0', invalid)).toBeNull()
    }
    expect(clock(3599.8)).toBe('1:00:00')
    expect(clock(299.8, true)).toBe('5:00')
  })
})

describe('Calendario de El Prat', () => {
  test('mantiene cada carrera hasta la medianoche de Madrid', () => {
    expect(upcomingRaces(new Date('2027-03-14T22:59Z'))[0]).toBe(BARCELONA)
    expect(upcomingRaces(new Date('2027-03-14T23:00Z'))).not.toContain(
      BARCELONA,
    )
  })

  test('todas las carreras tienen fuente e imagen local distinta', async () => {
    expect(new Set(RACES.map((race) => race.image)).size).toBe(RACES.length)
    for (const race of RACES) {
      expect(new URL(race.url).protocol).toBe('https:')
      expect(await Bun.file('public' + race.image).exists()).toBe(true)
    }
  })

  test('cambia de sábado a la hora de salida, incluido el cambio de hora', () => {
    expect(getNextRun(new Date('2027-03-27T06:59Z')).isToday).toBe(true)
    expect(
      getNextRun(new Date('2027-03-27T07:00Z')).startsAt.toISOString(),
    ).toBe('2027-04-03T06:00:00.000Z')
  })
})
