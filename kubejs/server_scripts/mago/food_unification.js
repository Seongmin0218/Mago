/**
 * Mago - Food Unification
 * Minecraft 1.21.1 / NeoForge / KubeJS
 *
 * 완성음식 대표 통합
 *
 * 기존 조리설비와 고유 음식 유지
 * 커스텀 레시피는 필요한 경우 직접 재등록
 */

// ==========================================
// 대표 음식 매핑
// ==========================================

const MAGO_FOOD_STANDARD = [

  // Cooked Rice
  [
    'farmersdelight:cooked_rice',
    'kaleidoscope_cookery:cooked_rice'
  ],

  // Fried Egg
  [
    'kaleidoscope_cookery:fried_egg',
    'farmersdelight:fried_egg'
  ],

  // French Onion Soup
  [
    'farmersdelight:onion_soup',
    'extradelight:onion_soup'
  ],

  // Borscht
  [
    'kaleidoscope_cookery:borscht',
    'extradelight:borscht'
  ],

  // Orange Chicken
  [
    'fruitsdelight:orange_chicken',
    'extradelight:orange_chicken'
  ],

  // Pumpkin Pie Slice
  [
    'farmersdelight:pumpkin_pie_slice',
    'extradelight:pumpkin_pie_slice'
  ],

  // Pickled Egg
  [
    'extradelight:pickled_egg_item',
    'culturaldelights:pickled_egg'
  ],

  // Pickle
  [
    'extradelight:gherkin_item',
    'culturaldelights:pickle'
  ],

  // Cut Pickle
  [
    'extradelight:sliced_gherkin_item',
    'culturaldelights:cut_pickle'
  ],

  // Popcorn
  [
    'culturaldelights:popcorn',
    'extradelight:popcorn'
  ]

]

// ==========================================
// 레시피 통합
// ==========================================

ServerEvents.recipes(event => {

  const FD = 'farmersdelight:'
  const ED = 'extradelight:'
  const CD = 'culturaldelights:'
  const KC = 'kaleidoscope_cookery:'
  const FR = 'farmersrespite:'
  const FDL = 'fruitsdelight:'

  const RICE = KC + 'cooked_rice'

  const item = id => ({ item: id })
  const tag = id => ({ tag: id })

  const stack = (id, count) => ({
    id: id,
    count: count
  })

  const replaceRecipe = (id, recipe) => {
    event.remove({ id: id })
    event.custom(recipe).id(id)
  }

  // ----------------------------------------
  // 모든 기존 음식의 후속 재료 호환
  // ----------------------------------------

  MAGO_FOOD_STANDARD.forEach(pair => {
    event.replaceInput({}, pair[0], pair[1])
  })

  // ========================================
  // 1. Cooked Rice
  // FD -> KC
  // ========================================

  event.replaceOutput(
    {},
    FD + 'cooked_rice',
    RICE
  )

  // FD Cooking Pot 제작법 유지
  replaceRecipe(
    FD + 'cooking/cooked_rice',
    {
      type: FD + 'cooking',

      cookingtime: 100,
      experience: 0.35,

      ingredients: [
        tag('c:crops/rice')
      ],

      result: stack(RICE, 1)
    }
  )

  // ========================================
  // 2. Fried Egg
  // KC -> FD
  // ========================================

  event.replaceOutput(
    {},
    KC + 'fried_egg',
    FD + 'fried_egg'
  )

  // KC Pot의 1~9개 일괄 조리 유지
  var eggIngredients = []

  for (var eggCount = 1; eggCount <= 9; eggCount++) {

    eggIngredients = []

    for (var eggIndex = 0; eggIndex < eggCount; eggIndex++) {
      eggIngredients.push(tag('c:eggs'))
    }

    replaceRecipe(
      KC + 'pot/egg_to_fried_egg_' + eggCount,
      {
        type: KC + 'pot',

        ingredients: eggIngredients,

        result: stack(
          FD + 'fried_egg',
          eggCount
        )
      }
    )
  }

  // ========================================
  // 3. French Onion Soup
  // FD -> ED
  // ========================================

  event.replaceOutput(
    {},
    FD + 'onion_soup',
    ED + 'onion_soup'
  )

  // FD의 기존 조리법 유지
  replaceRecipe(
    FD + 'cooking/onion_soup',
    {
      type: FD + 'cooking',

      experience: 1.0,
      recipe_book_tab: 'meals',

      ingredients: [
        tag('c:crops/onion'),
        tag('c:crops/onion'),
        tag('c:foods/bread'),
        tag('c:drinks/milk')
      ],

      result: stack(
        ED + 'onion_soup',
        1
      )
    }
  )

  // ========================================
  // 4. Borscht
  // KC -> ED
  // ========================================

  event.replaceOutput(
    {},
    KC + 'borscht',
    ED + 'borscht'
  )

  // KC Stockpot
  replaceRecipe(
    KC + 'stockpot/borscht',
    {
      type: KC + 'stockpot',

      ingredients: [
        tag('c:foods/raw_beef'),
        tag('c:foods/raw_beef'),
        tag('c:crops/tomato'),
        tag('c:crops/tomato'),
        tag('c:crops/tomato'),
        tag('c:crops/tomato')
      ],

      result: stack(
        ED + 'borscht',
        1
      )
    }
  )

  // KC Flex Stockpot
  replaceRecipe(
    KC + 'flex_stockpot/borscht',
    {
      type: KC + 'flex_stockpot',

      ingredients: [
        tag('c:foods/raw_beef'),
        tag('c:crops/tomato')
      ],

      result: stack(
        ED + 'borscht',
        1
      )
    }
  )

  // ========================================
  // 5. Orange Chicken
  // FDL -> ED
  // ========================================

  event.replaceOutput(
    {},
    FDL + 'orange_chicken',
    ED + 'orange_chicken'
  )

  replaceRecipe(
    FDL + 'cooking/orange_chicken',
    {
      type: FD + 'cooking',

      container: stack(
        'minecraft:bowl',
        1
      ),

      experience: 0.1,
      recipe_book_tab: 'meals',

      ingredients: [
        tag('c:foods/raw_chicken'),
        item(FDL + 'orange_slice'),
        item(FDL + 'orange_slice'),
        item(FDL + 'orange_slice'),
        item(FDL + 'orange_slice'),
        item('minecraft:sugar')
      ],

      result: stack(
        ED + 'orange_chicken',
        1
      )
    }
  )

  // ========================================
  // 6. Pumpkin Pie Slice
  // FD -> ED
  // ========================================

  event.replaceOutput(
    {},
    FD + 'pumpkin_pie_slice',
    ED + 'pumpkin_pie_slice'
  )

  // 바닐라 호박 파이 -> ED 조각 4개
  replaceRecipe(
    FD + 'cutting/pumpkin_pie',
    {
      type: FD + 'cutting',

      ingredients: [
        item('minecraft:pumpkin_pie')
      ],

      tool: [
        {
          type: FD + 'item_ability',
          action: 'knife_dig'
        },
        tag('c:tools/knife')
      ],

      result: [
        {
          item: stack(
            ED + 'pumpkin_pie_slice',
            4
          )
        }
      ]
    }
  )

  // ED 조각 4개 -> 바닐라 호박 파이
  replaceRecipe(
    FD + 'pumpkin_pie_from_slices',
    {
      type: 'minecraft:crafting_shaped',

      category: 'misc',
      group: 'fd_pumpkin_pie',

      pattern: [
        '##',
        '##'
      ],

      key: {
        '#': item(
          ED + 'pumpkin_pie_slice'
        )
      },

      result: stack(
        'minecraft:pumpkin_pie',
        1
      )
    }
  )

  // ========================================
  // 7. Pickled Egg / Pickle / Cut Pickle
  // ED -> CD
  // ========================================

  const RETIRED_PICKLE_RECIPES = [

    // ED 절임병 생산
    ED + 'vat/pickled_eggs_block_item',
    ED + 'vat/gherkins_block_item',

    // ED 절임병에서 음식 제공
    ED + 'feast/pickled_egg_pull_feast',
    ED + 'feast/gherkin_pull_feast',

    // ED 피클 조각 제작
    ED + 'cutting/sliced_gherkin_knife'
  ]

  RETIRED_PICKLE_RECIPES.forEach(id => {
    event.remove({ id: id })
  })

  const RETIRED_PICKLE_ITEMS = [
    ED + 'pickled_egg_item',
    ED + 'pickled_eggs_block_item',

    ED + 'gherkin_item',
    ED + 'gherkins_block_item',

    ED + 'sliced_gherkin_item'
  ]

  RETIRED_PICKLE_ITEMS.forEach(id => {
    event.remove({ output: id })
  })

  // CD 절임 및 도마 가공은 유지.
  // ED의 다른 절임 음식도 유지.

  // ========================================
  // 8. Popcorn
  // CD -> ED
  // ========================================

  const POPCORN_RECIPES = [
    CD + 'smelting/popcorn',
    CD + 'smelting/popcorn_from_smoking',
    CD + 'smelting/popcorn_from_campfire'
  ]

  POPCORN_RECIPES.forEach(id => {
    event.remove({ id: id })
  })

  event.remove({
    output: CD + 'popcorn'
  })

  // ED의 화로 / 훈연기 / 모닥불 제작 유지

  // CD Popcorn Bucket 유지
  replaceRecipe(
    CD + 'popcorn_bucket',
    {
      type: 'minecraft:crafting_shapeless',

      ingredients: [
        item('minecraft:bucket'),

        item(ED + 'popcorn'),
        item(ED + 'popcorn'),
        item(ED + 'popcorn'),
        item(ED + 'popcorn'),
        item(ED + 'popcorn'),
        item(ED + 'popcorn'),

        item(ED + 'butter')
      ],

      result: stack(
        CD + 'popcorn_bucket',
        1
      )
    }
  )

  // ========================================
  // 9. ED Feast의 밥 호환
  // ========================================

  const STEWS = [
    'beef',
    'chicken',
    'fish',
    'lamb',
    'pork',
    'rabbit'
  ]

  STEWS.forEach(meat => {

    replaceRecipe(
      ED + 'feast/' +
        meat + '_stew_rice_feast',
      {
        type: ED + 'feast',

        container: item(RICE),

        out: {
          id: ED + meat + '_stew_feast'
        },

        result: stack(
          ED + meat + '_stew_rice',
          1
        )
      }
    )
  })

  const OTHER_FEASTS = [

    [
      'curry_rice_feast',
      'curry_feast',
      'curry_rice'
    ],

    [
      'soy_glazed_salmon_pull_feast',
      'soy_glazed_salmon_block_item',
      'soy_glazed_salmon_item'
    ],

    [
      'stirfry_bowl_feast',
      'stirfry_block_item',
      'stirfry'
    ]
  ]

  OTHER_FEASTS.forEach(data => {

    replaceRecipe(
      ED + 'feast/' + data[0],
      {
        type: ED + 'feast',

        container: item(RICE),

        out: {
          id: ED + data[1]
        },

        result: stack(
          ED + data[2],
          1
        )
      }
    )
  })

  // ========================================
  // 10. 밥을 용기로 사용하는 ED 요리
  // ========================================

  const riceCooking = (
    name,
    ingredients,
    count
  ) => {

    replaceRecipe(
      FD + name,
      {
        type: FD + 'cooking',

        container: stack(RICE, 1),

        experience: 1.0,
        recipe_book_tab: 'meals',

        ingredients: ingredients,

        result: stack(
          ED + name,
          count
        )
      }
    )
  }

  riceCooking(
    'beef_bulgogi',
    [
      tag('c:beef/cubed/raw'),
      tag('extradelight:processed/onion'),
      tag('c:chili/powder'),
      tag('c:condiments/hot_sauce'),
      tag('extradelight:processed/garlic'),
      tag('c:condiments/soy_sauce')
    ],
    2
  )

  riceCooking(
    'caramel_chicken',
    [
      tag('c:chicken/thigh/raw'),
      item('minecraft:sugar'),
      tag('extradelight:processed/onion'),
      tag('extradelight:processed/garlic'),
      tag('c:condiments/soy_sauce')
    ],
    2
  )

  riceCooking(
    'honey_chili_chicken',
    [
      tag('c:chicken/cubed/raw'),
      item('minecraft:honey_bottle'),
      tag('extradelight:processed/chili'),
      tag('extradelight:processed/garlic'),
      tag('extradelight:processed/ginger'),
      tag('c:condiments/soy_sauce')
    ],
    2
  )

  riceCooking(
    'melon_rind_stirfry',
    [
      item(ED + 'melon_rind'),
      tag('extradelight:processed/carrot'),
      tag('c:fish_sauce'),
      tag('c:condiments/soy_sauce'),
      tag('extradelight:processed/garlic'),
      tag('extradelight:processed/ginger')
    ],
    1
  )

  // ========================================
  // 11. ED 발효 레시피 밥 호환
  // ========================================

  replaceRecipe(
    ED + 'vat/miso_paste_item',
    {
      type: ED + 'vat',

      fluids: {
        amount: 250,
        fluid: 'minecraft:water'
      },

      ingredients: [
        tag('c:soybeans/cooked'),
        item(RICE),
        tag('c:soybeans/cooked'),
        item(RICE),
        tag('c:soybeans/cooked'),
        item(RICE)
      ],

      result: stack(
        ED + 'miso_paste_item',
        6
      ),

      stage_ingredients: [
        {
          ingredient: tag('c:salt'),
          lid: false,
          time: 48000
        },
        {
          ingredient: item(ED + 'yeast'),
          lid: true,
          time: 336000
        }
      ],

      stages: 2,

      usedItem: stack(
        'minecraft:glass_bottle',
        6
      )
    }
  )

  const naemMoo = (id, wrapping) => {

    replaceRecipe(
      id,
      {
        type: ED + 'vat',

        fluids: {
          amount: 250,
          fluid: 'minecraft:water'
        },

        ingredients: [
          tag('c:pork/ground/raw'),
          tag('extradelight:processed/garlic'),
          item(RICE),
          tag('extradelight:processed/chili')
        ],

        result: stack(
          ED + 'naem_moo_item',
          2
        ),

        stage_ingredients: [
          {
            ingredient: tag('c:salt'),
            lid: true,
            time: 120000
          }
        ],

        stages: 1,

        usedItem: stack(
          wrapping,
          2
        )
      }
    )
  }

  naemMoo(
    ED + 'vat/naem_moo_item',
    'minecraft:lily_pad'
  )

  naemMoo(
    'minecraft:vat/naem_moo_but_with_dripleaf',
    'minecraft:big_dripleaf'
  )

  // ========================================
  // 12. Honey Glazed Ham 밥 호환
  // ========================================

  // ED Oven 제작법
  replaceRecipe(
    ED + 'cooking/oven/honey_ham',
    {
      type: ED + 'oven',

      consumeContainer: true,

      container: stack(
        ED + 'tray',
        1
      ),

      cookingtime: 1600,
      experience: 1.0,

      ingredients: [
        tag('c:fruit/sweet_berry'),
        item('minecraft:honey_bottle'),
        tag('c:fruit/sweet_berry'),
        tag('c:fruit/sweet_berry'),
        item(FD + 'ham'),
        tag('c:fruit/sweet_berry'),
        item(RICE),
        item(ED + 'butter'),
        item(RICE)
      ],

      result: stack(
        FD + 'honey_glazed_ham_block',
        1
      )
    }
  )

  // CD Baking 제작법
  replaceRecipe(
    FD + 'honey_glazed_ham',
    {
      type: CD + 'baking',

      cookingtime: 200,

      ingredients: [
        item('minecraft:sweet_berries'),
        item('minecraft:honey_bottle'),
        item('minecraft:sweet_berries'),
        item('minecraft:sweet_berries'),
        item(FD + 'smoked_ham'),
        item('minecraft:sweet_berries'),
        item(RICE),
        item('minecraft:bowl'),
        item(RICE)
      ],

      result: stack(
        FD + 'honey_glazed_ham_block',
        1
      )
    }
  )

  // ========================================
  // 13. FR Coffee Cake 오븐 제작 전환
  // ========================================

  // 최초 조합대 제작만 제거
  event.remove({
    id: FR + 'coffee_cake'
  })

  // FR 기존 재료 구성 유지.
  // 커피 원두는 ED 로스팅 완료 원두 사용.
  event.custom({
    type: ED + 'oven',

    consumeContainer: false,

    container: stack(
      ED + 'square_pan',
      1
    ),

    cookingtime: 800,
    experience: 1.0,

    ingredients: [
      tag('c:drinks/milk'),
      tag('c:sugar'),
      tag('c:drinks/milk'),

      item(ED + 'coffee_beans'),
      tag('c:eggs'),
      item(ED + 'coffee_beans'),

      tag('c:crops/wheat'),
      tag('c:crops/wheat'),
      tag('c:crops/wheat')
    ],

    result: stack(
      FR + 'coffee_cake',
      1
    )

  }).id('mago:oven/farmersrespite_coffee_cake')

})

// ==========================================
// 음식 태그 통합
// ==========================================

ServerEvents.tags('item', event => {

  const FD = 'farmersdelight:'
  const ED = 'extradelight:'
  const CD = 'culturaldelights:'
  const KC = 'kaleidoscope_cookery:'
  const FDL = 'fruitsdelight:'

  const replaceTag = (
    tag,
    retired,
    standard
  ) => {
    event.remove(tag, retired)
    event.add(tag, standard)
  }

  // Cooked Rice
  replaceTag(
    'c:foods/cooked_rice',
    FD + 'cooked_rice',
    KC + 'cooked_rice'
  )

  replaceTag(
    FD + 'meals',
    FD + 'cooked_rice',
    KC + 'cooked_rice'
  )

  // Fried Egg
  replaceTag(
    'c:foods/cooked_eggs',
    KC + 'fried_egg',
    FD + 'fried_egg'
  )

  event.add(
    'c:foods/cooked_egg',
    FD + 'fried_egg'
  )

  // 익힌 달걀이 생달걀 조리를 우회하지
  // 않도록 원본 KC Fried Egg만 제거.
  event.remove(
    'c:eggs',
    KC + 'fried_egg'
  )

  replaceTag(
    KC + 'meals',
    KC + 'fried_egg',
    FD + 'fried_egg'
  )

  // French Onion Soup
  replaceTag(
    FD + 'meals',
    FD + 'onion_soup',
    ED + 'onion_soup'
  )

  // Borscht
  replaceTag(
    KC + 'meals',
    KC + 'borscht',
    ED + 'borscht'
  )

  // Orange Chicken
  replaceTag(
    'diet:fruits',
    FDL + 'orange_chicken',
    ED + 'orange_chicken'
  )

  replaceTag(
    'diet:proteins',
    FDL + 'orange_chicken',
    ED + 'orange_chicken'
  )

  // Pumpkin Pie Slice
  replaceTag(
    'c:foods/pie',
    FD + 'pumpkin_pie_slice',
    ED + 'pumpkin_pie_slice'
  )

  replaceTag(
    FD + 'sweets',
    FD + 'pumpkin_pie_slice',
    ED + 'pumpkin_pie_slice'
  )

  // Pickled Egg
  replaceTag(
    'c:foods/pickled/egg',
    ED + 'pickled_egg_item',
    CD + 'pickled_egg'
  )

  // Pickle
  replaceTag(
    'c:foods/pickled/vegetables/cucumber',
    ED + 'gherkin_item',
    CD + 'pickle'
  )

  // Cut Pickle
  replaceTag(
    'c:foods/pickled/vegetables/cucumber/sliced',
    ED + 'sliced_gherkin_item',
    CD + 'cut_pickle'
  )

  // Popcorn
  replaceTag(
    'c:popcorn',
    CD + 'popcorn',
    ED + 'popcorn'
  )

  replaceTag(
    'c:foods/popcorn',
    CD + 'popcorn',
    ED + 'popcorn'
  )

  replaceTag(
    'supplementaries:cookies',
    CD + 'popcorn',
    ED + 'popcorn'
  )

})

// ==========================================
// JEI 중복 음식 숨김
// ==========================================

RecipeViewerEvents.removeEntries('item', event => {

  MAGO_FOOD_STANDARD.forEach(pair => {
    event.remove(pair[0])
  })

  // ED 중복 절임병
  event.remove(
    'extradelight:pickled_eggs_block_item'
  )

  event.remove(
    'extradelight:gherkins_block_item'
  )

})