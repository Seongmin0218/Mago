/**
 * Mago - Ingredient Automation
 * Minecraft 1.21.1 / NeoForge / KubeJS
 * Create 6.0.10
 * Extra Delight 2.7.2
 *
 * 식용유 및 식초 공업 생산
 *
 * Cooking Oil:
 * Mechanical Press + Basin
 *
 * Vinegar:
 * Mechanical Mixer + Basin
 *
 * Bottling:
 * Spout
 *
 * 기존 ED 수동 가공 레시피 유지.
 */

ServerEvents.recipes(event => {

  const ED = 'extradelight:'

  const OIL = ED + 'oil_fluid'
  const VINEGAR = ED + 'vinegar_fluid'

  // ==========================================
  // 1. Cooking Oil
  // Mechanical Press + Basin
  // ==========================================

  // 대두 1개 -> 식용유 250mB

  event.custom({

    type: 'create:compacting',

    ingredients: [
      {
        item: ED + 'soybeans'
      }
    ],

    results: [
      {
        id: OIL,
        amount: 250
      }
    ]

  }).id('mago:compacting/soybean_oil')


  // 해바라기 씨앗 1개 -> 식용유 250mB

  event.custom({

    type: 'create:compacting',

    ingredients: [
      {
        item: ED + 'sunflower_seeds'
      }
    ],

    results: [
      {
        id: OIL,
        amount: 250
      }
    ]

  }).id('mago:compacting/sunflower_oil')


  // ==========================================
  // 2. Vinegar
  // Mechanical Mixer + Basin
  // ==========================================
  //
  // ED Fermentation Vat의 원료와 수율 유지.
  //
  // 물 1000mB
  // 발효 원료 1개
  // 설탕 1개
  // 효모 1개
  //
  // -> 식초 1000mB
  // ==========================================

  event.custom({

    type: 'create:mixing',

    ingredients: [

      {
        type: 'neoforge:single',
        fluid: 'minecraft:water',
        amount: 1000
      },

      // ED 원본 식초 발효 원료

      {
        type: 'neoforge:compound',

        children: [

          {
            tag: 'c:fruit'
          },

          {
            tag: 'c:crops/sugar_cane'
          },

          {
            item: 'minecraft:sugar'
          },

          {
            tag: 'c:crops/wheat'
          },

          {
            tag: 'c:crops/rice'
          }

        ]
      },

      // 추가 설탕

      {
        item: 'minecraft:sugar'
      },

      // 발효용 효모

      {
        item: ED + 'yeast'
      }

    ],

    processing_time: 2400,

    results: [

      {
        id: VINEGAR,
        amount: 1000
      }

    ]

  }).id('mago:mixing/vinegar')


  // ==========================================
  // 3. Cooking Oil 병입
  // Spout
  // ==========================================

  event.custom({

    type: 'create:filling',

    ingredients: [

      {
        item: 'minecraft:glass_bottle'
      },

      {
        type: 'neoforge:single',
        fluid: OIL,
        amount: 250
      }

    ],

    results: [

      {
        id: ED + 'cooking_oil',
        count: 1
      }

    ]

  }).id('mago:filling/cooking_oil')


  // ==========================================
  // 4. Vinegar 병입
  // Spout
  // ==========================================

  event.custom({

    type: 'create:filling',

    ingredients: [

      {
        item: 'minecraft:glass_bottle'
      },

      {
        type: 'neoforge:single',
        fluid: VINEGAR,
        amount: 250
      }

    ],

    results: [

      {
        id: ED + 'vinegar',
        count: 1
      }

    ]

  }).id('mago:filling/vinegar')

})