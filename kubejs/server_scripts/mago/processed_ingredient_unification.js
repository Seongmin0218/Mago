/**
 * Mago - Processed Ingredient Unification
 * Minecraft 1.21.1 / NeoForge / KubeJS
 *
 * 가공식재료 대표 통합
 *
 * Butter      : CD -> ED
 * Cheese      : Tide -> ED / CD
 * Cooking Oil : CD -> ED
 * Vinegar     : CD -> ED / KT
 * Cinnamon    : CD -> ED
 * Marshmallow : CD -> ED
 *
 * 기존 고유 음식 및 전문 조리 공정 유지
 */

// ==========================================
// 중복 가공식재료 레시피 통합
// ==========================================

ServerEvents.recipes(event => {

  const CD = 'culturaldelights:'
  const ED = 'extradelight:'
  const KT = 'kaleidoscope_tavern:'

  // ----------------------------------------
  // Cinnamon Mint Curry 제거
  // ----------------------------------------

  event.remove({
    id: CD + 'cooking/cinnamon_mint_curry'
  })

  event.remove({
    id: CD + 'tofu/cinnamon_mint_curry'
  })

  event.remove({
    output: CD + 'cinnamon_mint_curry'
  })

  // ----------------------------------------
  // Northstar Salt -> CD Salt
  // ----------------------------------------

  event.replaceInput(
    {},
    'northstar:salt',
    CD + 'salt'
  )

  // 버전별 레시피 네임스페이스 차이 대응
  const NORTHSTAR_SALT_RECIPES = [
    'northstar:crushing/basalt',
    'northstar:crushing/mars_gravel',
    'northstar:compacting/brine_to_salt',

    'create:crushing/basalt',
    'create:crushing/mars_gravel',
    'create:compacting/brine_to_salt'
  ]

  NORTHSTAR_SALT_RECIPES.forEach(id => {
    event.remove({ id: id })
  })

  // Basalt -> CD Salt
  event.custom({
    type: 'create:crushing',

    ingredients: [
      {
        item: 'minecraft:basalt'
      }
    ],

    processing_time: 1000,

    results: [
      {
        id: CD + 'salt',
        count: 2
      },
      {
        id: CD + 'salt',
        count: 1,
        chance: 0.75
      },
      {
        id: CD + 'salt',
        count: 1,
        chance: 0.25
      }
    ]

  }).id('mago:crushing/basalt_to_salt')

  // Mars Gravel -> Mars Sand + CD Salt
  event.custom({
    type: 'create:crushing',

    ingredients: [
      {
        item: 'northstar:mars_gravel'
      }
    ],

    processing_time: 500,

    results: [
      {
        id: 'northstar:mars_sand',
        count: 1
      },
      {
        id: CD + 'salt',
        count: 4,
        chance: 0.75
      },
      {
        id: CD + 'salt',
        count: 2,
        chance: 0.25
      }
    ]

  }).id('mago:crushing/mars_gravel_to_salt')

  // Brine -> CD Salt
  event.custom({
    type: 'create:compacting',

    ingredients: [
      {
        type: 'neoforge:tag',
        tag: 'c:brine',
        amount: 750
      }
    ],

    heat_requirement: 'heated',

    results: [
      {
        id: CD + 'salt',
        count: 1
      }
    ]

  }).id('mago:compacting/brine_to_salt')

  // ----------------------------------------
  // 중복 생산 레시피 제거
  // ----------------------------------------

  const REMOVED_RECIPES = [

    // Butter
    CD + 'butter',

    // Cheese
    'tidesdelight:cheese',

    // Cooking Oil
    CD + 'sunflower_oil',

    // Vinegar
    CD + 'aging/fermenting/vinegar',

    // Cinnamon
    CD + 'cutting/jungle_log_cinnamon',
    CD + 'cutting/jungle_wood_cinnamon',

    // Marshmallow
    CD + 'marshmallow',
    CD + 'cooking/marshmallow'
  ]

  REMOVED_RECIPES.forEach(id => {
    event.remove({ id: id })
  })

  // 추가 중복 생산 레시피 차단
  const RETIRED_OUTPUTS = [
    CD + 'butter',
    'tidesdelight:cheese',
    CD + 'cooking_oil',
    CD + 'vinegar',
    CD + 'cinnamon',
    CD + 'marshmallow'
  ]

  RETIRED_OUTPUTS.forEach(id => {
    event.remove({ output: id })
  })

  // ----------------------------------------
  // 기존 음식의 재료 호환
  // ----------------------------------------

  const REPLACEMENTS = [
    [CD + 'butter', ED + 'butter'],
    ['tidesdelight:cheese', '#c:cheese'],
    [CD + 'cooking_oil', ED + 'cooking_oil'],
    [CD + 'vinegar', '#c:vinegar'],
    [CD + 'cinnamon', ED + 'ground_cinnamon'],
    [CD + 'marshmallow', ED + 'marshmallow']
  ]

  REPLACEMENTS.forEach(pair => {
    event.replaceInput({}, pair[0], pair[1])
  })

  // ========================================
  // 커스텀 조리 레시피 명시적 재등록
  // ========================================
  //
  // CD Aging / Baking 등의 커스텀 레시피는
  // 일반 replaceInput만으로 처리되지 않을 수 있다.
  //
  // 원본 조리 시간, 재료 수량, 산출량을 보존하고
  // 통합된 식재료만 교체한다.
  // ========================================

  const item = id => ({ item: id })
  const tag = id => ({ tag: id })

  const replaceRecipe = (id, recipe) => {
    event.remove({ id: id })
    event.custom(recipe).id(id)
  }

  // ----------------------------------------
  // Pickled Egg
  // ED / KT Vinegar 사용 가능
  // ----------------------------------------

  replaceRecipe(
    CD + 'aging/fermenting/pickled_egg',
    {
      type: CD + 'aging',
      cooktime: 200,

      ingredients: [
        tag('c:eggs'),
        tag('c:eggs'),
        tag('c:eggs'),
        tag('c:eggs'),
        tag('c:vinegar'),
        tag('c:dusts/salt')
      ],

      result: {
        id: CD + 'pickled_egg',
        count: 4
      }
    }
  )

  // ----------------------------------------
  // Pickle
  // ED / KT Vinegar 사용 가능
  // ----------------------------------------

  replaceRecipe(
    CD + 'aging/fermenting/pickle',
    {
      type: CD + 'aging',
      cooktime: 200,

      ingredients: [
        item(CD + 'cucumber'),
        item(CD + 'cucumber'),
        item(CD + 'cucumber'),
        item(CD + 'cucumber'),
        tag('c:vinegar'),
        tag('c:dusts/salt')
      ],

      result: {
        id: CD + 'pickle',
        count: 4
      }
    }
  )

  // ----------------------------------------
  // Bloody Mary
  // ED / KT Vinegar 호환
  // ----------------------------------------

  replaceRecipe(
    CD + 'aging/chilling/bloody_mary',
    {
      type: CD + 'aging',
      cooktime: 200,

      ingredients: [
        item(CD + 'vodka'),
        tag('c:crops/tomato'),
        item('minecraft:ice'),
        item('minecraft:blaze_powder'),
        tag('c:vinegar'),
        tag('c:fruits/lemon')
      ],

      temperature: 'cold',

      container: {
        item: 'minecraft:glass_bottle'
      },

      result: {
        id: CD + 'bloody_mary',
        count: 1
      }
    }
  )

  // ----------------------------------------
  // Fermented Spider Eye
  // CD의 숙성 제조법 유지
  // ----------------------------------------

  replaceRecipe(
    'minecraft:fermented_spider_eye',
    {
      type: CD + 'aging',
      cooktime: 200,

      ingredients: [
        item('minecraft:spider_eye'),
        item('minecraft:spider_eye'),
        item('minecraft:spider_eye'),
        tag('c:vinegar')
      ],

      result: {
        id: 'minecraft:fermented_spider_eye',
        count: 3
      }
    }
  )

  // ----------------------------------------
  // Cola
  // CD Cinnamon -> ED Ground Cinnamon
  // ----------------------------------------

  replaceRecipe(
    CD + 'aging/chilling/cola',
    {
      type: CD + 'aging',
      cooktime: 200,

      ingredients: [
        tag('c:buckets/water'),
        item('minecraft:ice'),
        item(ED + 'ground_cinnamon'),

        {
          type: 'neoforge:compound',
          children: [
            item(ED + 'ground_cinnamon'),
            tag('c:crops/ginger')
          ]
        },

        item('minecraft:sugar'),
        tag('c:fruits/lemon')
      ],

      temperature: 'cold',

      container: {
        item: 'minecraft:glass_bottle'
      },

      result: {
        id: CD + 'cola',
        count: 1
      }
    }
  )

  // ----------------------------------------
  // Butterscotch Cinnamon Pie
  // CD Butter / Cinnamon -> ED
  // ----------------------------------------

  replaceRecipe(
    CD + 'baking/butterscotch_cinnamon_pie',
    {
      type: CD + 'baking',
      cookingtime: 200,
      experience: 1.0,

      ingredients: [
        item(ED + 'ground_cinnamon'),
        item(ED + 'ground_cinnamon'),
        item(ED + 'ground_cinnamon'),
        item(ED + 'butter'),
        item('farmersdelight:pie_crust')
      ],

      result: {
        id: CD + 'butterscotch_cinnamon_pie',
        count: 1
      }
    }
  )

  // ----------------------------------------
  // Cinnamon Cracker
  // ----------------------------------------

  replaceRecipe(
    CD + 'baking/cinnamon_cracker',
    {
      type: CD + 'baking',
      cookingtime: 200,
      experience: 1.0,

      ingredients: [
        item(ED + 'ground_cinnamon'),
        item(ED + 'ground_cinnamon'),
        tag('c:foods/dough/wheat')
      ],

      result: {
        id: CD + 'cinnamon_cracker',
        count: 4
      }
    }
  )

  // ----------------------------------------
  // 정글나무 껍질 벗기기
  // CD Cinnamon 부산물만 제거
  // ----------------------------------------

  const JUNGLE_WOOD = [
    'jungle_log',
    'jungle_wood'
  ]

  JUNGLE_WOOD.forEach(name => {

    replaceRecipe(
      CD + 'cutting/' + name + '_cinnamon',
      {
        type: 'farmersdelight:cutting',

        ingredients: [
          item('minecraft:' + name)
        ],

        tool: {
          tag: 'c:tools/knife'
        },

        result: [
          {
            item: {
              id: 'minecraft:stripped_' + name,
              count: 1
            }
          }
        ]
      }
    )
  })

})

// ==========================================
// 식재료 공용 태그 통합
// ==========================================

ServerEvents.tags('item', event => {

  // ----------------------------------------
  // Salt
  // Northstar -> CD / ED
  // ----------------------------------------

  event.remove(
    'c:dusts/salt',
    'northstar:salt'
  )

  event.remove(
    'c:salt',
    'northstar:salt'
  )

  event.add(
    'c:dusts/salt',
    'culturaldelights:salt'
  )

  event.add(
    'c:dusts/salt',
    'extradelight:salt'
  )

  event.add(
    'c:salt',
    'culturaldelights:salt'
  )

  event.add(
    'c:salt',
    'extradelight:salt'
  )

  // ----------------------------------------
  // Butter
  // ----------------------------------------

  event.remove(
    'c:butter',
    'culturaldelights:butter'
  )

  event.add(
    'c:butter',
    'extradelight:butter'
  )

  // ----------------------------------------
  // Cheese
  // ED / CD 모두 사용 가능
  // ----------------------------------------

  const CHEESE_TAGS = [
    'c:cheese',
    'c:cheeses',
    'c:foods/cheese',
    'farmersdelight:cheese',
    'brewinandchewin:foods/cheese_wedge'
  ]

  CHEESE_TAGS.forEach(tag => {

    event.remove(
      tag,
      'tidesdelight:cheese'
    )

    event.add(
      tag,
      'extradelight:cheese'
    )

    event.add(
      tag,
      'culturaldelights:cheese_wedge'
    )
  })

  // ----------------------------------------
  // Cooking Oil
  // ----------------------------------------

  const OIL_TAGS = [
    'c:cooking_oil',
    'c:cookingoil',
    'c:cookingoil/cookingoil',
    'extradelight:frying_oil'
  ]

  OIL_TAGS.forEach(tag => {

    event.remove(
      tag,
      'culturaldelights:cooking_oil'
    )

    event.add(
      tag,
      'extradelight:cooking_oil'
    )
  })

  // ----------------------------------------
  // Vinegar
  // ED / KT 모두 사용 가능
  // ----------------------------------------

  event.remove(
    'c:vinegar',
    'culturaldelights:vinegar'
  )

  event.add(
    'c:vinegar',
    'extradelight:vinegar'
  )

  event.add(
    'c:vinegar',
    'kaleidoscope_tavern:vinegar'
  )

  // ----------------------------------------
  // Cinnamon
  // ----------------------------------------

  const CINNAMON_TAGS = [
    'c:cinnamon/ground',
    'c:dusts/cinnamon',
    'c:groundcinnamon'
  ]

  CINNAMON_TAGS.forEach(tag => {

    event.remove(
      tag,
      'culturaldelights:cinnamon'
    )

    event.add(
      tag,
      'extradelight:ground_cinnamon'
    )
  })

  // ----------------------------------------
  // Marshmallow
  // CD의 꼬치 및 캠프파이어 콘텐츠 유지
  // ----------------------------------------

  const MARSHMALLOW_TAGS = [
    'c:marshmallow',
    'culturaldelights:marshmallows'
  ]

  MARSHMALLOW_TAGS.forEach(tag => {

    event.remove(
      tag,
      'culturaldelights:marshmallow'
    )

    event.add(
      tag,
      'extradelight:marshmallow'
    )
  })

})

// ==========================================
// 중복 아이템 JEI 숨김
// ==========================================

RecipeViewerEvents.removeEntries('item', event => {

  const RETIRED = [
    'culturaldelights:butter',
    'tidesdelight:cheese',
    'culturaldelights:cooking_oil',
    'culturaldelights:vinegar',
    'culturaldelights:cinnamon',
    'culturaldelights:marshmallow',

    // 중복 및 불필요 음식
    'culturaldelights:cinnamon_mint_curry',

    // Northstar Salt
    'northstar:salt'
  ]

  RETIRED.forEach(id => {
    event.remove(id)
  })

})