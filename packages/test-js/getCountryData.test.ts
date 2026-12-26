import { expect, test } from 'bun:test'

import { countries3to2 } from '../countries/src/data/countries.3to2.ts'
import { countries } from '../countries/src/data/countries.ts'
import { getCountryData, getCountryDataList } from '../countries/src/getCountryData.ts'

test('getCountryData()', () => {
  const countryDataUA = getCountryData('UA')

  expect(countryDataUA.iso2).toBe('UA')
  expect(countryDataUA.iso3).toBe('UKR')
  expect(countryDataUA.name).toBe('Ukraine')
})

test('getCountryDataList()', () => {
  const countryDataList = getCountryDataList()
  const countryCodeList = Object.keys(countries)

  expect(countryDataList.length).toBe(countryCodeList.length)

  for (const countryData of countryDataList) {
    expect(typeof countryData).toBe('object')
    expect(countryData.iso2).toBeTruthy()
    expect(countries3to2[countryData.iso3]).toBe(countryData.iso2)
    expect(countryData.name).toBeTruthy()
  }
})
