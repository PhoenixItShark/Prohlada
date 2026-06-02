export const PRODUCTS = [
  {
    id: 'industrial',
    icon: 'Refrigerator',
    specs: [
      { key: 'temp', value: '0 °C … +8 °C' },
      { key: 'volume', value: '600 – 2 400 л' },
      { key: 'power', value: '0.6 – 2.4 кВт·год' },
      { key: 'use', value: 'Продукти, напівфабрикати' },
    ],
  },
  {
    id: 'freezer',
    icon: 'Snowflake',
    specs: [
      { key: 'temp', value: '−18 °C … −25 °C' },
      { key: 'volume', value: '1 200 – 6 000 л' },
      { key: 'power', value: '2.8 – 8.5 кВт·год' },
      { key: 'use', value: "М'ясо, риба, морозиво" },
    ],
  },
  {
    id: 'blast',
    icon: 'ThermometerSnowflake',
    specs: [
      { key: 'temp', value: '−35 °C … −40 °C' },
      { key: 'volume', value: '90 – 600 кг / цикл' },
      { key: 'power', value: '5.2 – 22 кВт·год' },
      { key: 'use', value: 'Шокова заморозка' },
    ],
  },
  {
    id: 'coldroom',
    icon: 'Warehouse',
    specs: [
      { key: 'temp', value: '−25 °C … +12 °C' },
      { key: 'volume', value: '9 – 240 м³' },
      { key: 'power', value: '3.0 – 28 кВт·год' },
      { key: 'use', value: 'Склад, логістика' },
    ],
  },
]
